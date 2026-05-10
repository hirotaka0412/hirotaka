import { useEffect, useRef, useState } from 'react';
import { HandLandmarker, FilesetResolver } from '@mediapipe/tasks-vision';
import type { Direction } from '../hooks/useGameLoop';

interface CameraControlsProps {
  onDirectionChange: (dir: Direction) => void;
}

export default function CameraControls({ onDirectionChange }: CameraControlsProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [landmarker, setLandmarker] = useState<HandLandmarker | null>(null);
  const [isCameraReady, setIsCameraReady] = useState(false);
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);
  const lastTimeRef = useRef<number>(0);

  useEffect(() => {
    async function setupMediaPipe() {
      const vision = await FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
      );
      const handLandmarker = await HandLandmarker.createFromOptions(vision, {
        baseOptions: {
          modelAssetPath: `https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task`,
          delegate: "GPU"
        },
        runningMode: "VIDEO",
        numHands: 1
      });
      setLandmarker(handLandmarker);
    }
    setupMediaPipe();
  }, []);

  useEffect(() => {
    if (!videoRef.current) return;

    navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480 } })
      .then((stream) => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.onloadedmetadata = () => {
            videoRef.current?.play();
            setIsCameraReady(true);
          };
        }
      })
      .catch((err) => console.error("Camera access denied:", err));

    return () => {
      const stream = videoRef.current?.srcObject as MediaStream;
      stream?.getTracks().forEach(track => track.stop());
    };
  }, []);

  useEffect(() => {
    if (!landmarker || !isCameraReady || !videoRef.current || !canvasRef.current) return;

    let animationId: number;
    const ctx = canvasRef.current.getContext('2d');

    const processVideo = () => {
      if (!videoRef.current || !landmarker || !ctx) return;

      const startTimeMs = performance.now();
      const results = landmarker.detectForVideo(videoRef.current, startTimeMs);

      ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);

      if (results.landmarks && results.landmarks.length > 0) {
        const landmarks = results.landmarks[0];
        // Landmark 5: Index finger mcp (付け根)
        // Landmark 8: Index finger tip (先)
        const tip = landmarks[8];
        const base = landmarks[5];

        // 1. 指の向きを計算 (角度)
        // カメラが鏡合わせ(scaleX(-1))なので、dx を反転させてユーザーの見た目と合わせる
        const dx = base.x - tip.x; 
        const dy = tip.y - base.y;
        const angle = Math.atan2(dy, dx) * (180 / Math.PI); // -180 to 180

        // 2. 移動ベクトルを計算
        const currentPos = { x: tip.x, y: tip.y };
        if (lastPosRef.current) {
          // 移動量も同様に dx を反転(base - tip の関係性)
          const mdx = lastPosRef.current.x - currentPos.x;
          const mdy = currentPos.y - lastPosRef.current.y;
          const moveDist = Math.sqrt(mdx * mdx + mdy * mdy);
          const moveAngle = Math.atan2(mdy, mdx) * (180 / Math.PI);

          // 閾値: 移動量が一定以上、かつ角度が一致
          const MOVE_THRESHOLD = 0.02; 
          const ANGLE_TOLERANCE = 45;

          if (moveDist > MOVE_THRESHOLD && startTimeMs - lastTimeRef.current > 100) {
            let detectedDir: Direction = 'NONE';
            
            // 指の向きで大まかな方向を決定
            // 0度は右、90度は下、-90度は上、180度は左
            if (angle > -135 && angle <= -45) detectedDir = 'UP';
            else if (angle > 45 && angle <= 135) detectedDir = 'DOWN';
            else if (angle > -45 && angle <= 45) detectedDir = 'RIGHT';
            else detectedDir = 'LEFT';

            // 移動方向も同じ系統かチェック (精度向上)
            let moveDir: Direction = 'NONE';
            if (moveAngle > -135 && moveAngle <= -45) moveDir = 'UP';
            else if (moveAngle > 45 && moveAngle <= 135) moveDir = 'DOWN';
            else if (moveAngle > -45 && moveAngle <= 45) moveDir = 'RIGHT';
            else moveDir = 'LEFT';

            if (detectedDir === moveDir) {
              onDirectionChange(detectedDir);
              lastTimeRef.current = startTimeMs;
            }
          }
        }
        lastPosRef.current = currentPos;

        // デバッグ描画
        drawLandmarks(ctx, landmarks);
      }

      animationId = requestAnimationFrame(processVideo);
    };

    const drawLandmarks = (ctx: CanvasRenderingContext2D, landmarks: any[]) => {
      ctx.fillStyle = '#00ff00';
      landmarks.forEach(point => {
        ctx.beginPath();
        ctx.arc(point.x * canvasRef.current!.width, point.y * canvasRef.current!.height, 4, 0, 2 * Math.PI);
        ctx.fill();
      });
      // 指先の強調
      ctx.fillStyle = '#ff0000';
      ctx.beginPath();
      ctx.arc(landmarks[8].x * canvasRef.current!.width, landmarks[8].y * canvasRef.current!.height, 6, 0, 2 * Math.PI);
      ctx.fill();
    };

    processVideo();
    return () => cancelAnimationFrame(animationId);
  }, [landmarker, isCameraReady, onDirectionChange]);

  return (
    <div className="camera-controls">
      <video 
        ref={videoRef} 
        style={{ display: 'none' }} 
        playsInline 
      />
      <canvas 
        ref={canvasRef} 
        width={320} 
        height={240} 
        style={{ 
          border: '2px solid #444', 
          borderRadius: '8px',
          backgroundColor: '#000',
          transform: 'scaleX(-1)' // 鏡合わせにする
        }} 
      />
      <div className="camera-status">
        {!landmarker ? "Loading AI..." : !isCameraReady ? "Starting Camera..." : "Camera Ready"}
      </div>
    </div>
  );
}

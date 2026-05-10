# 作成したゲームを起動するには、以下の手順で開発サーバーを立ち上げてください。

  1. ターミナルでディレクトリに移動する
  まず、ゲームのプロジェクトフォルダに移動します。
   1 cd private\kobe_katsu

  2. 開発サーバーを起動する
  次に、以下のコマンドを実行します。
   1 npm run dev

  3. ブラウザで開く
  コマンドを実行すると、ターミナルに以下のようなURLが表示されます。
  Local: <http://localhost:5173/>

  このURL（通常は <http://localhost:5173/>）をブラウザのポインタでクリックするか、直接ブラウザに入力して開いてください。

  ---

  操作方法

* 移動: キーボードの 矢印キー (Arrow Keys) または WASDキー
* 目的: ゴーストに捕まらないように、画面上のドットをすべて食べるとクリアです。
* パワーエサ: 大きなドットを食べるとゴーストが青くなり、一定時間こちらから倒せる（食べる）ようになります。

  ゲームを終了したい場合は、ターミナルで q キーを押すか、Ctrl + C を押してサーバーを停止してください。

git init
   2     git add .
   3     git commit -m "Initial Pac-Man commit"
   4     git remote add origin [https://github.com/hirotaka0412/hirotaka.git]
   5     git push -u origin main

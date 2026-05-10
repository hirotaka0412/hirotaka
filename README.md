# 作成したゲームを起動するには、以下の手順で開発サーバーを立ち上げてください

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

## React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

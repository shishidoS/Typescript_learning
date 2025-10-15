# React TypeScript Learning App

新型コロナウイルス感染者データを表示するReactアプリケーションです。国別の感染者数や回復者数を確認できます。

## 概要

このプロジェクトは、React.jsの学習を目的として作成されました。外部APIからデータを取得し、コンポーネント間でのデータのやり取りやstate管理の実装を学べる構成になっています。

## 主な機能

- 🌍 国選択セレクター
- 📊 感染者数・回復者数の表示
- 🔄 APIからのリアルタイムデータ取得
- 📱 レスポンシブデザイン
- 🛣️ React Routerによるページルーティング

## 技術スタック

- **React** 19.2.0
- **React Router** 6.8.0
- **JavaScript (ES6+)**
- **CSS3**
- **Create React App**

## プロジェクト構造

```
src/
├── components/          # 再利用可能なコンポーネント
│   ├── Header.js       # ヘッダーコンポーネント
│   ├── Results.js      # 結果表示コンポーネント
│   ├── Selector.js     # 国選択コンポーネント
│   └── Title.js        # タイトルコンポーネント
├── pages/              # ページコンポーネント
│   └── TopPage.js      # メインページ
├── countries.json      # 国データ
├── App.js             # メインアプリケーション
└── index.js           # エントリーポイント
```

## セットアップ

### 必要な環境

- Node.js (14.0.0以上)
- npm または yarn

### インストール手順

1. リポジトリをクローン
```bash
git clone <repository-url>
cd react-typescript-learning-app
```

2. 依存関係をインストール
```bash
npm install
```

3. 開発サーバーを起動
```bash
npm start
```

4. ブラウザで [http://localhost:3000](http://localhost:3000) を開く

## 利用可能なスクリプト

### `npm start`
開発モードでアプリを起動します。
ブラウザで [http://localhost:3000](http://localhost:3000) を開いて確認できます。

### `npm test`
テストランナーを対話モードで起動します。

### `npm run build`
本番用にアプリをビルドして `build` フォルダに出力します。

## API仕様

このアプリは以下のAPIエンドポイントを使用しています：

```
GET https://monotein-books.vercel.app/api/corona-tracker/country/{country}
```

### レスポンス例
```json
[
  {
    "Date": "2021-01-01T00:00:00Z",
    "Confirmed": 123456,
    "Recovered": 98765,
    "Deaths": 1234
  }
]
```

## コンポーネント説明

### `App.js`
- アプリケーションのメインエントリーポイント
- ルーティング設定
- グローバルstate管理

### `TopPage.js`
- メインページコンポーネント
- 各コンポーネントをレイアウト

### `Selector.js`
- 国選択ドロップダウン
- APIデータ取得のトリガー

### `Results.js`
- 感染者数・回復者数の表示
- データの整形と表示

## 学習ポイント

このプロジェクトで学べる内容：

- ✅ React関数コンポーネントの作成
- ✅ useState、useEffectフックの使用
- ✅ propsを使ったコンポーネント間のデータ受け渡し
- ✅ fetch APIを使った外部データ取得
- ✅ JSXの記述方法
- ✅ React Routerによるルーティング
- ✅ イベントハンドリング

## トラブルシューティング

### よくある問題

1. **React Router関連のエラー**
   - React RouterとReactのバージョン互換性を確認
   - `npm install react-router-dom@6.8.0` で修正

2. **APIエラー**
   - ネットワーク接続を確認
   - CORS設定を確認

3. **Hook関連のエラー**
   - Reactの複数バージョンがインストールされていないか確認
   - `npm ls react` でバージョンを確認

## 今後の拡張予定

- [ ] TypeScriptへの移行
- [ ] データ可視化（グラフ表示）
- [ ] エラーハンドリングの改善
- [ ] ユニットテストの追加
- [ ] PWA対応

## ライセンス

このプロジェクトはMITライセンスの下で公開されています。

## 貢献

プルリクエストやイシューの報告を歓迎します。

## 概要

都道府県別の総人口推移グラフを表示するSPA  
アクセンチュア社の転職時課題

## 利用ツール・環境等

ページ配布: Cloudflare pages  
BFF: Cloudflare workers

アプリフレームワーク: Nuxt4系  
言語: TypeScript  
UI: nuxt-headlessui・Tailwind  
グラフ表示: ～～～～  
Linter: ESLint  
Formatter: Prettier  
UnitTest: Vitest

## コミットルール

そのコミット一つが意味のあるコミットにする

```
feat:     機能追加
fix:      バグ修正
test:     テスト
chore:    設定・依存関係など
style:    UI周りの変更
refactor: リファクタ
```

## セットアップ・サーバー上げ

Start the development server on `http://localhost:3000`:

```bash
npm install
```

```bash
npm run dev
```

## デプロイ

検討中、CDにする？

## 参考サイト

プロジェクトセットアップ  
https://nuxt.com/docs/4.x/getting-started/installation  
Linter・Formatter適用  
https://zenn.dev/renatti/articles/300d64bc74280b
静的ページ配信  
https://developers.cloudflare.com/workers/static-assets/migration-guides/migrate-from-pages/#project-configuration  
https://developers.cloudflare.com/workers/ci-cd/builds/build-branches/  


ヘッドレスUI適用  
https://nuxt.com/modules/headlessui  
TailWind適用  
https://tailwindcss.com/docs/installation/framework-guides/nuxt

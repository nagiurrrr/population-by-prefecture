## 概要

都道府県別の人口推移グラフ（総人口・年少人口・生産年齢人口・老年人口）を表示するSPA  
動くものはこちらから -> https://population-by-prefecture.nagiurrrr.workers.dev/

## 利用ツール・環境等

ページ配布・BFF: Cloudflare Workers

アプリフレームワーク: Nuxt4系  
言語: TypeScript  
UI: reka-ui・Tailwind  
グラフ表示: vue-chartjs  
Linter: ESLint  
Formatter: Prettier  
UnitTest: Vitest

## アーキテクチャ

規模が小さいためもっともシンプルな feature-based な構成にする

```
app
├ app.vue                        // 選択した県・表示モードを持ち、featuresに渡す
├ features
| ├ prefectures
| | └ PrefectureSelector.vue
| └ population                   // 実運用の規模では prefectures に内包してもよさそう
|   ├ PopulationGraph.vue
|   └ PopulationModeSelector.vue
├ components
| └ ui                           // 使いまわしの効く見た目だけのパーツ、大きいパーツが出てきたらlayoutsのようにフォルダ分けしてもよさそう
|   ├ Checkbox.vue
|   └ Spinner.vue
└ utils
  └ api.ts                       // $fetchのラッパー、ローディング・エラー処理
```

ui は featuresを呼んではいけない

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

## 開発時セットアップ・サービス上げ・テスト

```bash
> npm install
```

```env
# .env ファイルを作成、これはリポジトリに上げないローカルファイル
NUXT_API_KEY="~~~~~~~~"
```

```bash
> npm run dev
```

```bash
> npm test
```

`http://localhost:3000` にて立ち上がる  
開発時のAPI呼び出しは、ローカルにあるenvファイル内のAPIキーを参照する

## デプロイ・運用

Cloudflare workersにて、mainの変更を検知しデプロイされる  
シークレットにAPIキーが格納されており、リクエスト時にBFFアプリに代入される  
また、デプロイ・ビルド時にはlintチェック・Unitテストが走り、失敗した場合はデプロイされない

## 参考サイト

- プロジェクトセットアップ
  - https://nuxt.com/docs/4.x/getting-started/installation
- Linter・Formatter適用
  - https://zenn.dev/renatti/articles/300d64bc74280b
- 静的ページ配信
  - https://developers.cloudflare.com/workers/static-assets/migration-guides/migrate-from-pages/#project-configuration
  - https://developers.cloudflare.com/workers/ci-cd/builds/build-branches/
- BFF作成
  - https://nuxt.com/docs/4.x/directory-structure/server
  - https://nuxt.com/docs/4.x/guide/going-further/runtime-config
- アーキテクチャ
  - https://vueschool.io/articles/vuejs-tutorials/how-to-structure-a-large-scale-vue-js-application/
- 自動インポート
  - https://zenn.dev/comm_vue_nuxt/articles/nuxt-auto-imports-use-by-products
- ヘッドレスUI適用
  - https://reka-ui.com/docs/components/checkbox
- Tailwind適用
  - https://tailwindcss.com/docs/installation/framework-guides/nuxt
  - https://tailwindcss.com/docs/flex
- グラフツール適用
  - https://vue-chartjs.org/guide/
  - https://www.chartjs.org/docs/latest/getting-started/integration.html#bundlers-webpack-rollup-etc
  - https://www.chartjs.org/docs/latest/configuration/responsive.html
  - https://www.chartjs.org/docs/latest/general/colors.html#advanced-color-palettes
- セグメントボタン
  - https://reka-ui.com/docs/components/toggle-group
  - https://www.tailframes.com/components/segmented-control
- スピナー
  - https://qiita.com/P-man_Brown/items/649ca4cc5c6676c1af1a
- fetchのラッパー
  - https://github.com/unjs/ofetch#%EF%B8%8F-interceptors
- テスト
  - https://nuxt.com/docs/4.x/getting-started/testing
  - https://vitest.dev/api/expect.html
  - https://vitest.dev/api/vi.html#vi-waitfor
  - https://test-utils.vuejs.org/guide/advanced/stubs-shallow-mount

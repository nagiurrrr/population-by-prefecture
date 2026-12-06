import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ["@nuxt/eslint", "reka-ui/nuxt", "@nuxt/icon"],
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  runtimeConfig: {
    apiKey: "",
    apiBase: "https://frontend-engineer-codecheck-api.mirai.yumemi.io/api/v1",
  },

  ssr: false,

  // tailwind適用
  css: ["~/assets/css/main.css"],
  vite: { plugins: [tailwindcss()] },

  // 自動インポートのディレクトリを追加
  imports: { dirs: ["features/**"] },
  components: [
    { path: "~/features", pathPrefix: false },
    { path: "~/components", pathPrefix: false },
  ],
});

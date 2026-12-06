import { defineVitestConfig } from "@nuxt/test-utils/config";

export default defineVitestConfig({
  test: {
    // nuxt環境で動かすと自動インポートなどがテストでもそのまま使える
    environment: "nuxt",
    // 初回はnuxtの立ち上げで時間かかるので長めにまつ
    testTimeout: 30000,
  },
});

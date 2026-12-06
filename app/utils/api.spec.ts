import { describe, it, expect } from "vitest";
import { registerEndpoint } from "@nuxt/test-utils/runtime";

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// 返事が早いAPIと遅いAPIを用意
registerEndpoint("/api/fast", async () => {
  await sleep(50);
  return {};
});
registerEndpoint("/api/slow", async () => {
  await sleep(300);
  return {};
});

describe("api", () => {
  it("並列で呼んだ時は、全部終わるまでローディング中のまま", async () => {
    const isLoading = useApiLoading();

    const slow = api("/api/slow"); // 遅い方はまだ待たない
    await api("/api/fast");
    expect(isLoading.value).toBe(true); // 早い方が終わっても遅い方が残っているのでローディング中

    await slow;
    expect(isLoading.value).toBe(false);
  });
});

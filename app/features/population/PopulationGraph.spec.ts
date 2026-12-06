import { describe, it, expect, vi } from "vitest";
import { mountSuspended, registerEndpoint } from "@nuxt/test-utils/runtime";
import PopulationGraph from "./PopulationGraph.vue";

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const hokkaido: Prefecture = { prefCode: 1, prefName: "北海道" };

// 人口API、呼ばれた回数を見たいので vi.fn で包む
const populationApi = vi.fn(() => ({
  message: null,
  result: {
    boundaryYear: 2020,
    data: POPULATION_MODES.map((label) => ({ label, data: [{ year: 2020, value: 100 }] })),
  },
}));
registerEndpoint("/api/population", populationApi);

// TODO: 時間があればグラフに渡すデータ(boundaryYearで切る、モード切替)もテストしたい
describe("PopulationGraph", () => {
  it("一度取得した県は、チェックを付け直しても再取得しない", async () => {
    const wrapper = await mountSuspended(PopulationGraph, {
      props: { selectedPrefs: [], mode: "総人口" },
      shallow: true, // グラフ(canvas)はテスト環境だと描けずにエラーになるので描かない
    });

    // 北海道をチェックしたら1回呼ばれる
    await wrapper.setProps({ selectedPrefs: [hokkaido] });
    await vi.waitFor(() => expect(populationApi).toHaveBeenCalledTimes(1));

    // 外して、もう一度チェック（取得済みなので呼ばれない）
    await wrapper.setProps({ selectedPrefs: [] });
    await wrapper.setProps({ selectedPrefs: [hokkaido] });
    await sleep(300);
    expect(populationApi).toHaveBeenCalledTimes(1);
  });
});

import { describe, it, expect, vi } from "vitest";
import { mountSuspended, registerEndpoint } from "@nuxt/test-utils/runtime";
import PrefectureSelector from "./PrefectureSelector.vue";

const hokkaido: Prefecture = { prefCode: 1, prefName: "北海道" };
const aomori: Prefecture = { prefCode: 2, prefName: "青森県" };

// 県一覧APIは2県だけ返す
registerEndpoint("/api/prefectures", () => ({ message: null, result: [hokkaido, aomori] }));

describe("PrefectureSelector", () => {
  it("チェックを入れると、選択した県に追加される", async () => {
    const wrapper = await mountSuspended(PrefectureSelector, { props: { modelValue: [hokkaido] } });
    await vi.waitFor(() => expect(wrapper.findAll("button[role='checkbox']")).toHaveLength(2)); // 県一覧が出るまで待つ

    await wrapper.findAll("button[role='checkbox']")[1]!.trigger("click"); // 青森県
    expect(wrapper.emitted("update:modelValue")![0]).toEqual([[hokkaido, aomori]]);
  });

  it("チェックを外すと、選択した県から除かれる", async () => {
    const wrapper = await mountSuspended(PrefectureSelector, { props: { modelValue: [hokkaido, aomori] } });
    await vi.waitFor(() => expect(wrapper.findAll("button[role='checkbox']")).toHaveLength(2));

    await wrapper.findAll("button[role='checkbox']")[0]!.trigger("click"); // 北海道
    expect(wrapper.emitted("update:modelValue")![0]).toEqual([[aomori]]);
  });
});

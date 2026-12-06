import { describe, it, expect } from "vitest";
import { mountSuspended } from "@nuxt/test-utils/runtime";
import PopulationModeSelector from "./PopulationModeSelector.vue";

describe("PopulationModeSelector", () => {
  it("押したモードに切り替わる", async () => {
    const wrapper = await mountSuspended(PopulationModeSelector, { props: { modelValue: "総人口" } });
    await wrapper.findAll("button")[3]!.trigger("click"); // 老年人口

    expect(wrapper.emitted("update:modelValue")![0]).toEqual(["老年人口"]);
  });

  it("選択中のモードをもう一度押しても、選択が外れない", async () => {
    const wrapper = await mountSuspended(PopulationModeSelector, { props: { modelValue: "総人口" } });
    await wrapper.findAll("button")[0]!.trigger("click"); // 総人口(選択中)

    // data-state="on" が選択中の印
    expect(wrapper.find("button[data-state='on']").text()).toBe("総人口");
  });
});

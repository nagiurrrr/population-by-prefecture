<!-- 他のセグメントボタンも発生する場合、components/uiに切り出したい -->

<script setup lang="ts">
const mode = defineModel<PopulationMode>({ default: "総人口" });
</script>

<template>
  <div class="flex justify-center">
    <ToggleGroupRoot
      type="single"
      :model-value="mode"
      class="m-4 p-2 inline-flex gap-4 bg-gray-200 rounded-md"
      @update:model-value="(v) => (mode = (v || mode) as PopulationMode)"
    >
      <ToggleGroupItem
        v-for="(m, i) in POPULATION_MODES"
        :key="i"
        :value="m"
        class="p-2 rounded-md data-[state=off]:text-slate-600 data-[state=on]:bg-white data-[state=on]:shadow"
      >
        {{ m }}
      </ToggleGroupItem>
    </ToggleGroupRoot>
  </div>
</template>

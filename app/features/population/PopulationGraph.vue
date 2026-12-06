<script setup lang="ts">
import { Line } from "vue-chartjs";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  Colors,
} from "chart.js";
ChartJS.register(LineElement, PointElement, CategoryScale, LinearScale, Tooltip, Legend, Colors);

const graphOptions = {
  responsive: true,
  maintainAspectRatio: false,
  scales: {
    x: { type: "category" as const, title: { display: true, text: "年度" } },
    y: { type: "linear" as const, title: { display: true, text: "人口数" } },
  },
  plugins: { colors: { forceOverride: true } },
};

const props = defineProps<{
  selectedPrefs: Prefecture[];
  mode: PopulationMode;
}>();

/** 選択された県の人口データを保持する、prefCodeがキーのオブジェクト */
const populationData = ref<Record<number, { boundaryYear: number; data: PopulationData[] }>>({});

// チェックされた県一覧を検知し、足りないデータを取得する
watch(
  () => props.selectedPrefs,
  async (selectedPrefs) => {
    // チェックされた県の中からデータがまだ入っていない県を抽出
    const missing = selectedPrefs.filter((p) => !populationData.value[p.prefCode]);
    // 並列でデータ取得
    const results = await Promise.all(
      missing.map(async ({ prefCode }) => ({
        key: prefCode,
        data: await $fetch("/api/population", { query: { prefCode } }),
      })),
    );
    // 格納
    results.forEach(({ key, data }) => {
      const isValid = POPULATION_MODES.every((m) => data.result.data.some((d) => d.label === m));
      if (!isValid) {
        showError({ statusMessage: "人口データの形式が不正" });
        return;
      }
      populationData.value[key] = data.result;
    });
  },
);

/** 選択された県とAPI取得したデータから、グラフ用のデータに変換 */
const graphData = computed(() => {
  const loaded = props.selectedPrefs.filter((p) => populationData.value[p.prefCode]);
  // prefCodeから"表示mode"のデータを取得する関数、boundaryYearまでのデータで切る
  const getTotalPopulation = (prefCode: number) => {
    const { boundaryYear, data } = populationData.value[prefCode]!;
    return data.find((d) => d.label === props.mode)!.data.filter((d) => d.year <= boundaryYear); // watchの格納時に値チェックを実施しているため「!」
  };
  const yearLabels = loaded[0] ? getTotalPopulation(loaded[0].prefCode).map((d) => d.year) : [];

  return {
    labels: yearLabels,
    datasets: loaded.map(({ prefCode, prefName }) => ({
      label: prefName,
      data: getTotalPopulation(prefCode).map((d) => d.value),
    })),
  };
});
</script>

<template>
  <div class="h-100 m-4">
    <Line :data="graphData" :options="graphOptions" />
  </div>
</template>

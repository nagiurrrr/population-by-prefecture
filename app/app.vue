<script setup lang="ts">
/** 選択した県一覧 */
const selectedPrefs = ref<Prefecture[]>([]);
/** グラフの表示モード */
const mode = ref<PopulationMode>("総人口");
/** API呼び出し待機中か否か */
const isLoading = useApiLoading();
</script>

<template>
  <div class="text-xl font-bold m-4 flex justify-center">都道府県別の人口推移グラフ</div>

  <!-- すべての都道府県のチェックボックス群 -->
  <PrefectureSelector v-model="selectedPrefs" />

  <!-- 人口グラフ -->
  <PopulationGraph :selected-prefs="selectedPrefs" :mode="mode" />

  <!-- 表示対象の切り替えセグメントボタン -->
  <PopulationModeSelector v-model="mode" />

  <!-- API呼び出し待機中のスピナー -->
  <Spinner v-if="isLoading" />
</template>

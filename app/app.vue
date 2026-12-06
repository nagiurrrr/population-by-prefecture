<script setup lang="ts">
/** 選択した県一覧 */
const selectedPrefs = ref<Prefecture[]>([]);
/** グラフの表示モード */
const mode = ref<PopulationMode>("総人口");
</script>

<template>
  <div>
    <h1>都道府県別の総人口推移グラフ</h1>

    <!-- すべての都道府県のチェックボックス群 -->
    <PrefectureSelector v-model="selectedPrefs" />

    <!-- 人口グラフ -->
    <PopulationGraph :selected-prefs="selectedPrefs" :mode="mode" />

    <!-- 表示対象の切り替えセグメントボタン -->
    <PopulationModeSelector v-model="mode" />
  </div>
</template>

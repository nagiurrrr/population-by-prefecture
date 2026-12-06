<script setup lang="ts">
const selectedPrefs = ref<Prefecture[]>([]);
</script>

<template>
  <div>
    <h1>都道府県別の総人口推移グラフ</h1>
    <PrefectureSelector v-model="selectedPrefs" />

    <PopulationGraph :selected-prefs="selectedPrefs" />
  </div>
</template>

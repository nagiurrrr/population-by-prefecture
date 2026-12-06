<script setup lang="ts">
const selectedPrefs = ref<Prefecture[]>([]);

const hoge = ref();

const onClickSecond = async () => {
  const data = await $fetch("/api/population?prefCode=5");
  console.log("🚀 --------------- data:", data);
  hoge.value = data.result;
};
</script>

<template>
  <div>
    <h1>都道府県別の総人口推移グラフ</h1>
    <PrefectureSelector v-model="selectedPrefs" />
    {{ selectedPrefs }}

    <button @click="onClickSecond">お試しボタン2</button>
    <div>{{ hoge }}</div>
  </div>
</template>

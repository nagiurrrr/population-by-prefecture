<script setup lang="ts">
const hoge = ref();
const onClick = async () => {
  const data = await $fetch("/api/prefectures");
  console.log("🚀 --------------- data:", data);
  hoge.value = data.result;
};
const onClickSecond = async () => {
  const data = await $fetch("/api/population?prefCode=5");
  console.log("🚀 --------------- data:", data);
  hoge.value = data.result;
};
</script>

<template>
  <div>
    <h1>都道府県別の総人口推移グラフ</h1>
    <button @click="onClick">お試しボタン1</button>
    <button @click="onClickSecond">お試しボタン2</button>
    <div>{{ hoge }}</div>
  </div>
</template>

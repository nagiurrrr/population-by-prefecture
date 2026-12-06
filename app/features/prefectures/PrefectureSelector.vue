<script setup lang="ts">
/** 県一覧 */
const allPrefs = ref<Prefecture[]>([]);
/** チェックボックスで選択した県 */
const selectedPrefs = defineModel<Prefecture[]>({ default: () => [] });

// 全体描画後に県一覧を取得
onMounted(async () => {
  allPrefs.value = (await api("/api/prefectures")).result;
});

/** チェックボックス押下時処理 */
const onToggle = (pref: Prefecture, checked: boolean) => {
  const filtered = selectedPrefs.value.filter((p) => p.prefCode !== pref.prefCode); // 重複検査したくないため、先に除去処理を実施
  selectedPrefs.value = checked ? [...filtered, pref] : filtered;
};
</script>

<template>
  <div class="border m-4 p-4 flex flex-wrap gap-4 bg-amber-100">
    <span v-if="!allPrefs.length"> （県一覧を取得中） </span>
    <template v-else>
      <Checkbox
        v-for="pref in allPrefs"
        :key="pref.prefCode"
        :model-value="selectedPrefs.some((p) => p.prefCode === pref.prefCode)"
        @update:model-value="(checked) => onToggle(pref, checked)"
      >
        {{ pref.prefName }}
      </Checkbox>
    </template>
  </div>
</template>

<script setup lang="ts">
const checked = defineModel<boolean>({ default: false });
</script>

<template>
  <label class="flex items-center gap-2 cursor-pointer">
    <CheckboxRoot
      v-model="checked"
      class="size-5 rounded-sm border border-gray-500 data-[state=checked]:bg-gray-800 text-white"
    >
      <CheckboxIndicator>
        <Icon name="radix-icons:check" />
      </CheckboxIndicator>
    </CheckboxRoot>
    <span><slot /></span>
  </label>
</template>

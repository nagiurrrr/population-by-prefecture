<script setup lang="ts">
const checked = defineModel<boolean>({ default: false });
</script>

<template>
  <label class="flex items-center gap-1">
    <CheckboxRoot v-model="checked" class="size-5 border data-[state=checked]:bg-green-400">
      <CheckboxIndicator>
        <Icon name="radix-icons:check" />
      </CheckboxIndicator>
    </CheckboxRoot>
    <span><slot /></span>
  </label>
</template>

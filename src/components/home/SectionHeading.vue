<script setup lang="ts">
defineProps<{
  title: string
  subtitle?: string
}>()
</script>

<template>
  <div class="mb-8 flex items-center">
    <span class="section-title-bg rounded-r-lg py-2 pr-6 pl-6 text-lg font-bold text-white">
      {{ title }}
    </span>
    <div
      class="mr-4 h-px flex-1 bg-gradient-to-l from-transparent via-brand-teal to-transparent"
    ></div>
    <span v-if="subtitle" class="mx-4 text-sm text-gray-500">{{ subtitle }}</span>
  </div>
</template>

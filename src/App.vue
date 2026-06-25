<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const layout = computed(() => {
  const layoutName = (route.meta.layout as string) ?? 'DefaultLayout'
  return layoutName
})
</script>

<template>
  <component :is="layout">
    <RouterView />
  </component>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

import BaseButton from '@/components/base/BaseButton.vue'

const router = useRouter()

function goHome() {
  router.push({ name: 'index' })
}
</script>

<template>
  <section class="not-found">
    <h2 class="not-found__code">۴۰۴</h2>
    <p class="not-found__text">صفحه مورد نظر یافت نشد.</p>
    <BaseButton @click="goHome">بازگشت به خانه</BaseButton>
  </section>
</template>

<style scoped>
.not-found {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1rem;
}

.not-found__code {
  font-size: 4rem;
  font-weight: 800;
  color: var(--color-primary);
  line-height: 1;
}

.not-found__text {
  color: var(--color-muted);
}
</style>

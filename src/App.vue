<script setup lang="ts">
import AppFooter from '@/components/widgets/AppFooter.vue'
import AppHeader from '@/components/widgets/AppHeader.vue'
import AppNavbar from '@/components/widgets/AppNavbar.vue'
</script>

<template>
  <div class="min-h-screen bg-gray-50 font-vazir">
    <AppHeader />
    <AppNavbar />

    <main>
      <RouterView />
    </main>

    <AppFooter />
    <PToast />
  </div>
</template>

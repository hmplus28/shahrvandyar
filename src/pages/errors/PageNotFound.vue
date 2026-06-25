<script setup lang="ts">
defineOptions({
  name: 'ErrorNotFoundPage',
})
</script>

<template>
  <div class="flex flex-col items-center justify-center min-h-[60vh] text-center px-6">
    <div class="text-[120px] font-black text-primary-100 tracking-tighter">404</div>
    <h1 class="text-3xl font-bold text-gray-700 -mt-8 mb-3">صفحه مورد نظر یافت نشد</h1>
    <p class="text-gray-500 max-w-xs mb-8">
      متأسفانه صفحه‌ای که به دنبال آن هستید وجود ندارد یا منتقل شده است.
    </p>

    <router-link to="/">
      <PButton label="بازگشت به صفحه اصلی" icon="pi pi-home" class="!rounded-2xl" />
    </router-link>
  </div>
</template>

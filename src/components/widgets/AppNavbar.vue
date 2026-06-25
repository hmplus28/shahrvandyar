<script setup lang="ts">
import { ref } from 'vue'

const navItems = ref([
  { label: 'نقشه', path: '/map', icon: 'pi pi-map' },
  { label: 'ثبت درخواست', path: '/requests', icon: 'pi pi-file-edit' },
  { label: 'پرداخت عوارض', path: '/payments', icon: 'pi pi-credit-card' },
  { label: 'تصدیق گواهی', path: '/verify', icon: 'pi pi-verified' },
  { label: 'خوداظهاری', path: '/self-declare', icon: 'pi pi-user-edit' },
  { label: 'گزارش مردمی', path: '/reports', icon: 'pi pi-megaphone' },
])
</script>

<template>
  <nav class="nav-blue text-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-12 text-sm">
        <div class="flex items-center gap-x-1 overflow-x-auto">
          <router-link
            v-for="item in navItems"
            :key="item.path"
            :to="item.path"
            class="flex items-center gap-1.5 px-4 py-2 rounded-lg hover:bg-white/10 transition-colors whitespace-nowrap"
            active-class="bg-white/15 font-medium"
          >
            <i :class="item.icon"></i>
            <span>{{ item.label }}</span>
          </router-link>
        </div>

        <div class="hidden lg:flex items-center gap-2 text-xs">
          <div class="flex items-center gap-1 bg-white/10 px-3 py-1 rounded-full">
            <i class="pi pi-map-marker"></i>
            <span>نقشه</span>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>

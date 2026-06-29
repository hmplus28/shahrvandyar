<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

import NavMegaMenu from './NavMegaMenu.vue'

const navItems = [
  {
    label: 'نقشه',
    to: '/map',
    icon: 'M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7',
  },
  {
    label: 'ثبت درخواست',
    to: '/requests',
    icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
    hasMega: true,
  },
  {
    label: 'پرداخت عوارض',
    to: '/payments',
    icon: 'M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z',
  },
  {
    label: 'تصدیق گواهی',
    to: '/verify',
    icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
  },
  {
    label: 'خوداظهاری',
    to: '/self-declare',
    icon: 'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z',
  },
  {
    label: 'گزارش مردمی',
    to: '/reports',
    icon: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z',
  },
]

const megaOpen = ref(false)
const mobileOpen = ref(false)

function toggleMega() {
  megaOpen.value = !megaOpen.value
  mobileOpen.value = false
}

function toggleMobile() {
  mobileOpen.value = !mobileOpen.value
  megaOpen.value = false
}

function closeMenus() {
  megaOpen.value = false
  mobileOpen.value = false
}

function onDocumentClick(event: MouseEvent) {
  const target = event.target as HTMLElement
  if (!target.closest('[data-nav-root]')) {
    closeMenus()
  }
}

onMounted(() => document.addEventListener('click', onDocumentClick))
onUnmounted(() => document.removeEventListener('click', onDocumentClick))
</script>

<template>
  <nav dir="rtl" class="nav-bg relative text-white" data-nav-root>
    <div class="mx-auto max-w-7xl px-4">
      <div class="flex h-12 items-center justify-between text-sm">
        <div class="flex items-center gap-2">
          <button
            type="button"
            class="flex h-9 w-9 items-center justify-center rounded-lg transition hover:bg-white/10 lg:hidden"
            aria-label="منوی موبایل"
            @click.stop="toggleMobile"
          >
            <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        <div class="hidden flex-1 items-center justify-start gap-1 overflow-x-auto lg:flex">
          <template v-for="item in navItems" :key="item.to">
            <button
              v-if="item.hasMega"
              type="button"
              class="flex shrink-0 items-center gap-1.5 rounded-lg px-4 py-2 whitespace-nowrap transition hover:bg-white/10"
              :class="{ 'bg-white/15 font-medium': megaOpen }"
              @click.stop="toggleMega"
            >
              <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  :d="item.icon"
                />
              </svg>
              <span>{{ item.label }}</span>
              <svg
                class="h-3 w-3 transition-transform duration-200"
                :class="{ 'rotate-180': megaOpen }"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
            <router-link
              v-else
              :to="item.to"
              class="flex shrink-0 items-center gap-1.5 rounded-lg px-4 py-2 whitespace-nowrap transition hover:bg-white/10"
              active-class="bg-white/15 font-medium"
              @click="closeMenus"
            >
              <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  :d="item.icon"
                />
              </svg>
              <span>{{ item.label }}</span>
            </router-link>
          </template>
        </div>

        <div class="hidden items-center gap-2 text-xs lg:flex">
          <router-link
            to="/map"
            class="flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 transition hover:bg-white/20"
          >
            <svg class="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            <span>نقشه</span>
          </router-link>
        </div>
      </div>
    </div>

    <NavMegaMenu :open="megaOpen" @close="closeMenus" />

    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-1"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-1"
    >
      <div v-if="mobileOpen" class="border-t border-white/10 bg-[#083057] lg:hidden">
        <div class="mx-auto max-w-7xl space-y-1 px-4 py-3">
          <template v-for="item in navItems" :key="item.to">
            <button
              v-if="item.hasMega"
              type="button"
              class="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 transition hover:bg-white/10"
              :class="{ 'bg-white/15 font-medium': megaOpen }"
              @click.stop="toggleMega"
            >
              <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  :d="item.icon"
                />
              </svg>
              <span>{{ item.label }}</span>
              <svg
                class="mr-auto h-3 w-3 transition-transform duration-200"
                :class="{ 'rotate-180': megaOpen }"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
            <router-link
              v-else
              :to="item.to"
              class="flex items-center gap-2 rounded-lg px-3 py-2.5 transition hover:bg-white/10"
              @click="closeMenus"
            >
              <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  :d="item.icon"
                />
              </svg>
              <span>{{ item.label }}</span>
            </router-link>
          </template>
        </div>
      </div>
    </Transition>
  </nav>
</template>

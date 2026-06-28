<script setup lang="ts">
import { ref } from 'vue'

import type { RequestMenuItem } from '@/data/requestMenus'

defineProps<{
  items: RequestMenuItem[]
  color?: string
}>()

const isOpen = ref(false)
</script>

<template>
  <div>
    <button
      type="button"
      class="flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-700 transition hover:bg-gray-50"
      @click="isOpen = !isOpen"
    >
      نمایش لیست درخواست‌ها
      <svg
        class="h-4 w-4 transition-transform duration-300"
        :class="{ 'rotate-180': isOpen }"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
      </svg>
    </button>

    <ul
      v-show="isOpen"
      class="mt-3 overflow-hidden rounded-xl border border-gray-100 bg-gray-50 text-right"
    >
      <li v-for="item in items" :key="item.label" class="border-b border-gray-100 last:border-b-0">
        <router-link
          :to="item.path || '/requests'"
          class="sub-item flex items-center justify-between px-4 py-3 text-sm text-gray-700 transition hover:text-[var(--item-color)]"
          :style="{ '--item-color': color || '#2a9d8f' }"
        >
          <span>{{ item.label }}</span>
          <svg
            class="h-4 w-4 shrink-0 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </router-link>
      </li>
    </ul>
  </div>
</template>

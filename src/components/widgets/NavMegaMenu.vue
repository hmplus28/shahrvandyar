<script setup lang="ts">
import { megaMenuGroups } from '@/data/requestMenus'

defineProps<{
  open: boolean
}>()

const emit = defineEmits<{
  close: []
}>()
</script>

<template>
  <Transition
    enter-active-class="transition duration-200 ease-out"
    enter-from-class="opacity-0 -translate-y-2"
    enter-to-class="opacity-100 translate-y-0"
    leave-active-class="transition duration-150 ease-in"
    leave-from-class="opacity-100 translate-y-0"
    leave-to-class="opacity-0 -translate-y-2"
  >
    <div
      v-if="open"
      class="absolute inset-x-0 top-full z-50 border-t border-white/10 bg-white shadow-xl"
    >
      <div class="mx-auto max-w-7xl px-4 py-6">
        <div class="mb-4 flex items-center justify-between">
          <h3 class="text-lg font-bold text-[#0a2e5c]">ثبت درخواست‌ها</h3>
          <button
            type="button"
            class="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600"
            @click="emit('close')"
          >
            <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div class="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          <div
            v-for="group in megaMenuGroups"
            :key="group.title"
            class="overflow-hidden rounded-xl border border-gray-100"
          >
            <div
              class="px-3 py-2.5 text-center text-sm font-bold text-white"
              :style="{ backgroundColor: group.color }"
            >
              {{ group.title }}
            </div>
            <ul class="divide-y divide-gray-100 bg-white">
              <li v-for="item in group.items" :key="item.label">
                <router-link
                  :to="item.path || '/requests'"
                  class="sub-item flex items-center gap-2 px-3 py-2.5 text-xs text-gray-700 transition hover:bg-gray-50"
                  @click="emit('close')"
                >
                  <svg
                    class="h-3.5 w-3.5 shrink-0 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  <span>{{ item.label }}</span>
                </router-link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

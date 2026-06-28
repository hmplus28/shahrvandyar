<script setup lang="ts">
import { useRouter } from 'vue-router'
import SectionHeading from './SectionHeading.vue'

const router = useRouter()

interface CommercialCard {
  title: string
  color: string
  items: string[]
}

const cards: CommercialCard[] = [
  {
    title: 'فرآیندهای صنفی',
    color: '#e8943a',
    items: ['صدور پروانه کسب', 'تمدید پروانه', 'تغییر صنف', 'پروانه بهداشت'],
  },
  {
    title: 'بازرگانی و بهره‌برداری',
    color: '#1a3a5c',
    items: ['مجوز تبلیغات', 'سامانه بهره‌برداری', 'اجاره غرفه', 'پروانه فعالیت'],
  },
]
</script>

<template>
  <section class="mx-auto max-w-7xl px-4 py-8">
    <SectionHeading title="ثبت درخواست های تجاری" subtitle="صاحب کسب و کار هستید؟" />

    <div class="mx-auto grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-2">
      <div
        v-for="(card, index) in cards"
        :key="card.title"
        class="card-hover overflow-hidden rounded-2xl bg-white shadow-sm"
      >
        <div
          class="flex flex-col items-center px-6 py-8 text-center text-white"
          :style="{ backgroundColor: card.color }"
        >
          <div class="icon-box mb-4 flex items-center justify-center">
            <!-- فرآیندهای صنفی -->
            <svg
              v-if="index === 0"
              class="h-20 w-20"
              viewBox="0 0 80 80"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect x="14" y="28" width="52" height="38" rx="3" stroke="white" stroke-width="2.5" />
              <path d="M14 36 H66" stroke="white" stroke-width="2" />
              <rect x="28" y="44" width="24" height="14" rx="2" stroke="white" stroke-width="2" />
              <path
                d="M30 20 H50 L56 28 H24 Z"
                stroke="white"
                stroke-width="2"
                stroke-linejoin="round"
              />
              <circle cx="40" cy="18" r="4" stroke="white" stroke-width="2" />
            </svg>
            <!-- بازرگانی و بهره‌برداری -->
            <svg
              v-else
              class="h-20 w-20"
              viewBox="0 0 80 80"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect x="10" y="24" width="60" height="42" rx="3" stroke="white" stroke-width="2.5" />
              <path d="M10 34 H70" stroke="white" stroke-width="2" />
              <rect x="20" y="42" width="18" height="14" rx="2" stroke="white" stroke-width="2" />
              <rect x="42" y="42" width="18" height="14" rx="2" stroke="white" stroke-width="2" />
              <path d="M28 14 H52" stroke="white" stroke-width="2.5" stroke-linecap="round" />
              <path d="M40 14 V24" stroke="white" stroke-width="2.5" stroke-linecap="round" />
              <path
                d="M34 56 L40 62 L46 56"
                stroke="white"
                stroke-width="2"
                stroke-linecap="round"
              />
            </svg>
          </div>
          <h3 class="text-lg font-bold">{{ card.title }}</h3>
        </div>

        <ul class="divide-y divide-gray-100">
          <li
            v-for="item in card.items"
            :key="item"
            class="sub-item flex cursor-pointer items-center justify-between px-5 py-3 text-sm text-gray-600"
          >
            <span>{{ item }}</span>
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
          </li>
        </ul>
      </div>
    </div>

    <div class="mt-8 flex justify-center">
      <button
        type="button"
        class="show-more-btn flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-medium transition"
        @click="router.push('/requests')"
      >
        نمایش لیست درخواست‌ها
        <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>
    </div>
  </section>
</template>

<script setup lang="ts">
import SectionHeading from './SectionHeading.vue'

interface PlanningCard {
  title: string
  color: string
  items: string[]
}

const cards: PlanningCard[] = [
  {
    title: 'پیش از ساخت',
    color: '#2a9d8f',
    items: ['صدور پروانه ساخت', 'توسعه بنا', 'اضافه اشکوب', 'مجوز کسب و پیشه'],
  },
  {
    title: 'در حال ساخت',
    color: '#1a3a5c',
    items: ['تمدید پروانه', 'اصلاح پروانه', 'عدم خلاف', 'تجدید پروانه'],
  },
  {
    title: 'پس از ساخت',
    color: '#e8943a',
    items: ['پایان کار', 'تعلیق مجوز', 'دریافت مفاصا', 'تفکیک آپارتمان'],
  },
  {
    title: 'سایر درخواست‌ها',
    color: '#1a6fa0',
    items: ['استعلام وضعیت ملک', 'تصدیق گواهی', 'خوداظهاری', 'درخواست بازدید'],
  },
]
</script>

<template>
  <section class="mx-auto max-w-7xl px-4 py-8">
    <SectionHeading title="ثبت درخواست های شهرسازی" subtitle="در چه مرحله‌ای از ساخت هستید؟" />

    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <div
        v-for="(card, index) in cards"
        :key="card.title"
        class="card-hover overflow-hidden rounded-2xl bg-white shadow-sm"
      >
        <div
          class="flex flex-col items-center px-4 py-6 text-center text-white"
          :style="{ backgroundColor: card.color }"
        >
          <div class="icon-box mb-3 flex items-center justify-center">
            <!-- پیش از ساخت -->
            <svg
              v-if="index === 0"
              class="h-20 w-20"
              viewBox="0 0 80 80"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect x="20" y="35" width="40" height="35" rx="2" stroke="white" stroke-width="2.5" />
              <path
                d="M15 35 L40 15 L65 35"
                stroke="white"
                stroke-width="2.5"
                stroke-linejoin="round"
              />
              <rect x="33" y="50" width="14" height="20" rx="1" stroke="white" stroke-width="2" />
              <rect x="24" y="42" width="10" height="8" rx="1" stroke="white" stroke-width="1.5" />
              <rect x="46" y="42" width="10" height="8" rx="1" stroke="white" stroke-width="1.5" />
            </svg>
            <!-- در حال ساخت -->
            <svg
              v-else-if="index === 1"
              class="h-20 w-20"
              viewBox="0 0 80 80"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect x="18" y="30" width="44" height="40" rx="2" stroke="white" stroke-width="2.5" />
              <path
                d="M12 30 L40 10 L68 30"
                stroke="white"
                stroke-width="2.5"
                stroke-linejoin="round"
              />
              <line
                x1="40"
                y1="10"
                x2="40"
                y2="70"
                stroke="white"
                stroke-width="2"
                stroke-dasharray="4 3"
              />
              <rect x="30" y="48" width="20" height="22" rx="1" stroke="white" stroke-width="2" />
              <circle cx="58" cy="22" r="8" stroke="white" stroke-width="2" />
              <path
                d="M55 22 L57 24 L62 19"
                stroke="white"
                stroke-width="2"
                stroke-linecap="round"
              />
            </svg>
            <!-- پس از ساخت -->
            <svg
              v-else-if="index === 2"
              class="h-20 w-20"
              viewBox="0 0 80 80"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect x="16" y="28" width="48" height="42" rx="2" stroke="white" stroke-width="2.5" />
              <path
                d="M10 28 L40 8 L70 28"
                stroke="white"
                stroke-width="2.5"
                stroke-linejoin="round"
              />
              <rect x="32" y="46" width="16" height="24" rx="1" stroke="white" stroke-width="2" />
              <rect x="22" y="36" width="10" height="10" rx="1" stroke="white" stroke-width="1.5" />
              <rect x="48" y="36" width="10" height="10" rx="1" stroke="white" stroke-width="1.5" />
              <path
                d="M28 58 L36 50 L44 56 L52 44"
                stroke="white"
                stroke-width="2"
                stroke-linecap="round"
              />
            </svg>
            <!-- سایر درخواست‌ها -->
            <svg
              v-else
              class="h-20 w-20"
              viewBox="0 0 80 80"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect x="14" y="18" width="52" height="54" rx="4" stroke="white" stroke-width="2.5" />
              <line
                x1="24"
                y1="32"
                x2="56"
                y2="32"
                stroke="white"
                stroke-width="2"
                stroke-linecap="round"
              />
              <line
                x1="24"
                y1="42"
                x2="48"
                y2="42"
                stroke="white"
                stroke-width="2"
                stroke-linecap="round"
              />
              <line
                x1="24"
                y1="52"
                x2="52"
                y2="52"
                stroke="white"
                stroke-width="2"
                stroke-linecap="round"
              />
              <circle cx="56" cy="58" r="12" stroke="white" stroke-width="2.5" />
              <path d="M56 52 V58 L60 62" stroke="white" stroke-width="2" stroke-linecap="round" />
            </svg>
          </div>
          <h3 class="text-lg font-bold">{{ card.title }}</h3>
        </div>

        <ul class="divide-y divide-gray-100">
          <li
            v-for="item in card.items"
            :key="item"
            class="sub-item flex cursor-pointer items-center justify-between px-4 py-3 text-sm text-gray-600"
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
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const openIndex = ref(-1)

const faqItems = [
  {
    question: 'سامانه شهروندیار چیست؟',
    answer:
      'شهروندیار، درگاه خدمات هوشمند و یکپارچه مدیریت شهری است که تمامی خدمات شهرداری اعم از شهرسازی، پرداخت عوارض، ثبت گزارش‌های مردمی (مانند سامانه ۱۳۷) و استعلامات را به صورت آنلاین و بدون نیاز به مراجعه حضوری به شهروندان ارائه می‌دهد.',
  },
  {
    question: 'آیا برای استفاده از خدمات سامانه حتماً باید ثبت‌نام کنم؟',
    answer: 'بله، برای دسترسی به تمامی خدمات سامانه شهروندیار نیاز به ثبت‌نام و احراز هویت دارید.',
  },
  {
    question: 'چگونه از تسویه شدن عوارض خود مطمئن شوم؟',
    answer: 'پس از پرداخت عوارض، می‌توانید از بخش رهگیری فیش وضعیت پرداخت خود را بررسی کنید.',
  },
  {
    question: 'برای شروع ساخت‌وساز در یک زمین خالی یا کلنگی چه درخواستی ثبت کنم؟',
    answer: 'برای شروع ساخت‌وساز باید از بخش «پیش از ساخت» درخواست «صدور پروانه» را ثبت نمایید.',
  },
]

function toggleFaq(index: number) {
  openIndex.value = openIndex.value === index ? -1 : index
}
</script>

<template>
  <section class="mx-auto max-w-4xl px-4 py-12">
    <div class="mb-8 flex items-center">
      <div class="h-px flex-1 bg-gradient-to-l from-transparent via-[#2a9d8f] to-transparent"></div>
      <h2 class="mx-4 text-2xl font-bold text-[#2a9d8f]">سوالات متداول</h2>
      <div class="h-px flex-1 bg-gradient-to-l from-transparent via-[#2a9d8f] to-transparent"></div>
    </div>

    <div class="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
      <div v-for="(item, index) in faqItems" :key="item.question" class="faq-item">
        <button
          type="button"
          class="flex w-full items-center justify-between px-6 py-5 text-right transition hover:bg-gray-50"
          @click="toggleFaq(index)"
        >
          <span class="font-bold text-[#1a3a5c]">{{ item.question }}</span>
          <svg
            class="chevron-icon h-5 w-5 flex-shrink-0 text-gray-400"
            :class="{ open: openIndex === index }"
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
        <div class="accordion-content" :class="{ open: openIndex === index }">
          <div
            class="mx-4 mb-4 rounded-b-lg bg-gray-50 p-4 px-6 pb-5 text-sm leading-7 text-gray-600"
          >
            {{ item.answer }}
          </div>
        </div>
      </div>

      <div class="p-4">
        <button
          type="button"
          class="show-more-btn flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-medium transition"
        >
          مشاهده بیشتر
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
    </div>
  </section>
</template>

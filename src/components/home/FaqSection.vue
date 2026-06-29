<script setup lang="ts">
import { ref, computed } from 'vue'

const openIndex = ref(-1)
const visibleCount = ref(4)
const showMoreStep = 4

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
  {
    question: 'آیا امکان پرداخت اقساطی عوارض وجود دارد؟',
    answer:
      'بله، برای برخی از عوارض امکان پرداخت اقساطی وجود دارد. پس از صدور فیش، گزینه پرداخت اقساطی را انتخاب کنید.',
  },
  {
    question: 'چگونه می‌توانم گزارش خرابی یا مشکل شهری را ثبت کنم؟',
    answer:
      'از بخش گزارش‌های مردمی (۱۳۷) می‌توانید با ثبت عنوان و توضیحات مشکل، گزارش خود را ارسال کنید و کد رهگیری دریافت نمایید.',
  },
  {
    question: 'آیا امکان پیگیری درخواست‌های قبلی وجود دارد؟',
    answer:
      'بله، در بخش «داشبورد من» یا «پیگیری درخواست‌ها» می‌توانید تمام درخواست‌های ثبت شده و وضعیت آن‌ها را مشاهده کنید.',
  },
  {
    question: 'مدت زمان صدور پروانه چقدر است؟',
    answer:
      'پس از تکمیل مدارک و پرداخت عوارض مربوطه، معمولاً بین ۷ تا ۱۵ روز کاری زمان نیاز است تا پروانه صادر شود.',
  },
]

const displayedItems = computed(() => faqItems.slice(0, visibleCount.value))
const hasMore = computed(() => visibleCount.value < faqItems.length)

function toggleFaq(index: number) {
  openIndex.value = openIndex.value === index ? -1 : index
}

function showMore() {
  visibleCount.value += showMoreStep
}
</script>

<template>
  <section dir="rtl" class="mx-auto max-w-4xl px-4 py-12 font-vazir">
    <div class="mb-8 flex items-center">
      <div class="h-px flex-1 bg-gradient-to-l from-transparent via-[#2a9d8f] to-transparent"></div>
      <h2 class="mx-4 text-2xl font-bold text-[#2a9d8f]">سوالات متداول</h2>
      <div class="h-px flex-1 bg-gradient-to-l from-transparent via-[#2a9d8f] to-transparent"></div>
    </div>

    <div class="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
      <div
        v-for="(item, index) in displayedItems"
        :key="item.question"
        class="faq-item border-b border-gray-100 last:border-b-0"
      >
        <button
          type="button"
          class="flex w-full items-center justify-between px-6 py-5 text-right transition-colors duration-200 hover:bg-gray-50"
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

      <div v-if="hasMore" class="p-4">
        <button
          type="button"
          class="show-more-btn flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200"
          @click="showMore"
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

<style scoped>
@import url('https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css');

.font-vazir {
  font-family: 'Vazirmatn', sans-serif;
}

.chevron-icon {
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.chevron-icon.open {
  transform: rotate(180deg);
  color: #2a9d8f;
}

.accordion-content {
  max-height: 0;
  overflow: hidden;
  opacity: 0;
  transition:
    max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1),
    opacity 0.3s ease;
}

.accordion-content.open {
  max-height: 500px;
  opacity: 1;
}

.faq-item {
  transition: background-color 0.2s ease;
}

.faq-item:has(.accordion-content.open) {
  background-color: rgba(42, 157, 143, 0.02);
}

.show-more-btn {
  color: #2a9d8f;
  background: linear-gradient(135deg, rgba(42, 157, 143, 0.05) 0%, rgba(42, 157, 143, 0.1) 100%);
  border: 1px solid rgba(42, 157, 143, 0.2);
}

.show-more-btn:hover {
  background: linear-gradient(135deg, rgba(42, 157, 143, 0.1) 0%, rgba(42, 157, 143, 0.15) 100%);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(42, 157, 143, 0.15);
}

.show-more-btn:hover svg {
  transform: translateY(2px);
}

.show-more-btn svg {
  transition: transform 0.2s ease;
}
</style>

<script setup lang="ts">
import SectionHeading from './SectionHeading.vue'

interface PaymentCard {
  title: string
  description: string
}

const cards: PaymentCard[] = [
  {
    title: 'عوارض نوسازی',
    description: 'پرداخت عوارض نوسازی و بهسازی ساختمان',
  },
  {
    title: 'عوارض درآمدی',
    description: 'پرداخت عوارض درآمدی و مالیاتی',
  },
  {
    title: 'عوارض کسب و پیشه',
    description: 'پرداخت عوارض کسب‌وکار و صنفی',
  },
  {
    title: 'رهگیری فیش',
    description: 'پیگیری وضعیت پرداخت و دریافت فیش',
  },
]
</script>

<template>
  <section class="mx-auto max-w-7xl px-4 py-8">
    <SectionHeading
      title="پرداخت عوارض"
      subtitle="عوارض ساختمان و کسب‌وکار خود را آنلاین مدیریت کنید"
    />

    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <router-link
        v-for="(card, index) in cards"
        :key="card.title"
        to="/payments"
        class="card-hover flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
      >
        <div
          class="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-brand-teal/10 text-brand-teal"
        >
          <!-- عوارض نوسازی -->
          <svg
            v-if="index === 0"
            class="h-8 w-8"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect
              x="6"
              y="14"
              width="20"
              height="14"
              rx="1.5"
              stroke="currentColor"
              stroke-width="1.5"
            />
            <path
              d="M4 14 L16 6 L28 14"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linejoin="round"
            />
            <rect
              x="12"
              y="20"
              width="8"
              height="8"
              rx="1"
              stroke="currentColor"
              stroke-width="1.5"
            />
          </svg>
          <!-- عوارض درآمدی -->
          <svg
            v-else-if="index === 1"
            class="h-8 w-8"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="16" cy="16" r="11" stroke="currentColor" stroke-width="1.5" />
            <path d="M16 10 V22" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
            <path
              d="M12 14 C12 12 14 10 16 10 C18 10 20 12 20 14 C20 16 16 17 16 19 C16 21 18 22 20 22"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
            />
          </svg>
          <!-- عوارض کسب و پیشه -->
          <svg
            v-else-if="index === 2"
            class="h-8 w-8"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect
              x="5"
              y="12"
              width="22"
              height="14"
              rx="2"
              stroke="currentColor"
              stroke-width="1.5"
            />
            <path d="M5 16 H27" stroke="currentColor" stroke-width="1.5" />
            <path
              d="M11 8 H21 L24 12 H8 Z"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linejoin="round"
            />
          </svg>
          <!-- رهگیری فیش -->
          <svg
            v-else
            class="h-8 w-8"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect
              x="7"
              y="5"
              width="18"
              height="22"
              rx="2"
              stroke="currentColor"
              stroke-width="1.5"
            />
            <line
              x1="11"
              y1="11"
              x2="21"
              y2="11"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
            />
            <line
              x1="11"
              y1="16"
              x2="18"
              y2="16"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
            />
            <circle cx="22" cy="22" r="6" stroke="currentColor" stroke-width="1.5" />
            <path
              d="M20 22 L21.5 23.5 L24 21"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
            />
          </svg>
        </div>

        <div class="text-right">
          <h3 class="mb-1 font-bold text-brand-slate">{{ card.title }}</h3>
          <p class="text-xs leading-5 text-gray-500">{{ card.description }}</p>
        </div>
      </router-link>
    </div>
  </section>
</template>

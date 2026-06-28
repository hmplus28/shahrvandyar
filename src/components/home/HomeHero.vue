<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
  <section class="mx-auto max-w-7xl px-4 py-8">
    <div class="grid grid-cols-12 gap-4">
      <div
        class="relative col-span-12 min-h-[320px] overflow-hidden rounded-2xl lg:col-span-8 lg:min-h-[400px]"
      >
        <img
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&h=600&fit=crop"
          alt="Construction"
          class="absolute inset-0 h-full w-full object-cover"
        />
        <div class="absolute inset-0 bg-gradient-to-l from-blue-200/80 to-transparent"></div>
        <div class="relative z-10 flex h-full flex-col justify-center px-8 text-right lg:px-12">
          <h2 class="mb-4 text-3xl font-bold text-brand-navy lg:text-4xl">
            انجام فرآیندهای شهرسازی
          </h2>
          <p class="mb-8 text-lg text-gray-700 lg:text-xl">بدون مراجعه حضوری</p>
          <button
            type="button"
            class="self-start rounded-full bg-white px-8 py-3 text-lg font-bold text-brand-navy shadow-lg transition hover:bg-gray-100"
            @click="router.push('/requests')"
          >
            ثبت درخواست شهرسازی
          </button>
        </div>
      </div>

      <div class="col-span-12 flex flex-col gap-4 lg:col-span-4">
        <button
          type="button"
          class="relative min-h-[190px] flex-1 overflow-hidden rounded-2xl text-right"
          @click="router.push('/payments')"
        >
          <img
            src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=300&fit=crop"
            alt="Payment"
            class="absolute inset-0 h-full w-full object-cover"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          <div class="relative z-10 flex h-full flex-col justify-end p-6 text-white">
            <h3 class="mb-1 text-2xl font-bold">پرداخت عوارض</h3>
            <p class="text-sm text-gray-200">عوارض ساختمان خود را مشاهده کن</p>
          </div>
        </button>

        <button
          type="button"
          class="relative min-h-[190px] flex-1 overflow-hidden rounded-2xl text-right"
          @click="router.push('/reports')"
        >
          <img
            src="https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600&h=300&fit=crop"
            alt="Report"
            class="absolute inset-0 h-full w-full object-cover"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          <div class="relative z-10 flex h-full flex-col justify-end p-6 text-white">
            <span class="text-4xl font-bold">۱۳۷</span>
            <h3 class="text-xl font-bold">گزارش مردمی</h3>
            <p class="text-sm text-gray-200">ثبت تخلفات ساختمانی و شهرسازی</p>
          </div>
        </button>
      </div>
    </div>
  </section>
</template>

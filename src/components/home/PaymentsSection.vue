<template>
  <section dir="rtl" class="mx-auto max-w-7xl px-4 py-8">
    <div class="mb-8 flex items-center">
      <span class="section-title-bg rounded-r-lg px-6 py-2 text-lg font-bold text-white">
        پرداخت عوارض
      </span>
      <div
        class="mx-4 h-px flex-1 bg-gradient-to-l from-transparent via-[#2a9d8f] to-transparent"
      ></div>
      <span class="mx-4 whitespace-nowrap text-sm text-gray-500">
        عوارض ساختمان و کسب‌وکار خود را آنلاین مدیریت کنید
      </span>
      <div
        class="mr-4 h-px flex-1 bg-gradient-to-l from-transparent via-[#2a9d8f] to-transparent"
      ></div>
    </div>

    <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      <!-- Renovation Tax -->
      <div
        class="card-hover flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
      >
        <div class="flex-shrink-0">
          <svg viewBox="0 0 80 80" class="h-20 w-20">
            <rect x="15" y="25" width="50" height="40" rx="3" fill="#FFCC80" />
            <polygon points="10,25 40,10 70,25" fill="#FF7043" />
            <rect x="30" y="40" width="15" height="25" rx="2" fill="#8D6E63" />
            <rect x="20" y="32" width="10" height="10" rx="1" fill="#FFF9C4" />
            <rect x="50" y="32" width="10" height="10" rx="1" fill="#FFF9C4" />
            <rect x="55" y="45" width="20" height="25" rx="2" fill="#A5D6A7" />
            <rect x="60" y="50" width="10" height="8" rx="1" fill="white" />
            <circle cx="65" cy="62" r="5" fill="#66BB6A" />
          </svg>
        </div>
        <div class="text-right">
          <h4 class="mb-1 text-lg font-bold text-[#1a3a5c]">عوارض نوسازی</h4>
          <p class="text-xs text-gray-500">پرداخت عوارض نوسازی ساختمان</p>
        </div>
      </div>

      <!-- Income Tax -->
      <div
        class="card-hover flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
      >
        <div class="flex-shrink-0">
          <svg viewBox="0 0 80 80" class="h-20 w-20">
            <rect x="10" y="20" width="45" height="50" rx="3" fill="#A5D6A7" />
            <rect x="15" y="25" width="35" height="5" rx="1" fill="#66BB6A" />
            <rect x="15" y="35" width="25" height="4" rx="1" fill="#81C784" />
            <rect x="15" y="43" width="30" height="4" rx="1" fill="#81C784" />
            <rect x="15" y="51" width="20" height="4" rx="1" fill="#81C784" />
            <rect x="15" y="59" width="28" height="4" rx="1" fill="#81C784" />
            <circle cx="58" cy="55" r="16" fill="#FFD54F" />
            <circle cx="58" cy="55" r="12" fill="#FFCA28" />
          </svg>
        </div>
        <div class="text-right">
          <h4 class="mb-1 text-lg font-bold text-[#1a3a5c]">عوارض درآمدی</h4>
          <p class="text-xs text-gray-500">پرداخت عوارض درآمدی</p>
        </div>
      </div>

      <!-- Business Tax -->
      <div
        class="card-hover flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
      >
        <div class="flex-shrink-0">
          <svg viewBox="0 0 80 80" class="h-20 w-20">
            <rect x="15" y="30" width="40" height="35" rx="3" fill="#FFB74D" />
            <rect x="10" y="25" width="50" height="8" rx="3" fill="#EF5350" />
            <rect x="12" y="25" width="10" height="8" rx="1" fill="white" opacity="0.9" />
            <rect x="24" y="25" width="10" height="8" rx="1" fill="white" opacity="0.9" />
            <rect x="36" y="25" width="10" height="8" rx="1" fill="white" opacity="0.9" />
            <rect x="48" y="25" width="10" height="8" rx="1" fill="white" opacity="0.9" />
            <rect x="22" y="42" width="12" height="23" rx="2" fill="#81D4FA" />
            <rect x="38" y="42" width="12" height="23" rx="2" fill="#81D4FA" />
            <rect x="52" y="40" width="22" height="25" rx="2" fill="#A5D6A7" />
            <rect x="56" y="45" width="14" height="10" rx="1" fill="white" />
            <circle cx="63" cy="60" r="4" fill="#66BB6A" />
          </svg>
        </div>
        <div class="text-right">
          <h4 class="mb-1 text-lg font-bold text-[#1a3a5c]">عوارض کسب و پیشه</h4>
          <p class="text-xs text-gray-500">پرداخت عوارض کسب و کار و مشاغل</p>
        </div>
      </div>

      <!-- Receipt Tracking -->
      <div
        class="card-hover flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
      >
        <div class="flex-shrink-0">
          <svg viewBox="0 0 80 80" class="h-20 w-20">
            <rect x="15" y="10" width="40" height="55" rx="3" fill="#E3F2FD" />
            <rect x="20" y="15" width="30" height="4" rx="1" fill="#90CAF9" />
            <rect x="20" y="23" width="25" height="3" rx="1" fill="#BBDEFB" />
            <rect x="20" y="30" width="28" height="3" rx="1" fill="#BBDEFB" />
            <rect x="20" y="37" width="20" height="3" rx="1" fill="#BBDEFB" />
            <rect x="20" y="44" width="26" height="3" rx="1" fill="#BBDEFB" />
            <rect x="20" y="51" width="22" height="3" rx="1" fill="#BBDEFB" />
            <circle cx="55" cy="50" r="18" fill="#42A5F5" />
            <circle cx="55" cy="50" r="12" fill="white" />
            <circle cx="55" cy="50" r="8" fill="#42A5F5" />
            <path d="M52 50 L55 53 L59 47" stroke="white" stroke-width="2" fill="none" />
          </svg>
        </div>
        <div class="text-right">
          <h4 class="mb-1 text-lg font-bold text-[#1a3a5c]">رهگیری فیش</h4>
          <p class="text-xs text-gray-500">رهگیری فیش های عوارض</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section-title-bg {
  background: linear-gradient(135deg, #2a9d8f 0%, #1f7a6f 100%);
  box-shadow: 0 4px 12px rgba(42, 157, 143, 0.3);
}

.card-hover {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
}

.card-hover:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.08);
  border-color: #e5e7eb;
}
</style>

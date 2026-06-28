<template>
  <section class="mx-auto max-w-7xl px-4 py-8">
    <div class="mb-8 flex items-center">
      <span class="section-title-bg rounded-r-lg px-6 py-2 text-lg font-bold text-white">
        ثبت درخواست های تجاری
      </span>
      <div
        class="mr-4 h-px flex-1 bg-gradient-to-l from-transparent via-[#2a9d8f] to-transparent"
      ></div>
      <span class="mx-4 text-sm text-gray-500">صاحب کسب و کار هستید؟</span>
    </div>

    <div class="mx-auto grid max-w-4xl grid-cols-2 gap-6">
      <!-- Guild Processes -->
      <div class="card-hover rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-sm">
        <div class="mb-6 flex justify-center">
          <svg viewBox="0 0 160 140" class="h-36 w-40">
            <rect x="30" y="50" width="100" height="70" rx="5" fill="#FFB74D" />
            <rect x="25" y="45" width="110" height="10" rx="3" fill="#FF8A65" />
            <rect x="20" y="35" width="120" height="15" rx="3" fill="#EF5350" />
            <rect x="25" y="35" width="20" height="15" rx="2" fill="white" opacity="0.9" />
            <rect x="50" y="35" width="20" height="15" rx="2" fill="white" opacity="0.9" />
            <rect x="75" y="35" width="20" height="15" rx="2" fill="white" opacity="0.9" />
            <rect x="100" y="35" width="20" height="15" rx="2" fill="white" opacity="0.9" />
            <rect x="40" y="70" width="30" height="50" rx="3" fill="#81D4FA" />
            <rect x="80" y="70" width="30" height="50" rx="3" fill="#81D4FA" />
            <rect x="45" y="75" width="20" height="20" rx="2" fill="#B3E5FC" />
            <rect x="85" y="75" width="20" height="20" rx="2" fill="#B3E5FC" />
            <circle cx="120" cy="95" r="18" fill="#FFD54F" />
            <circle cx="120" cy="95" r="14" fill="#FFCA28" />
            <circle cx="120" cy="95" r="10" fill="#FFB300" />
            <circle cx="135" cy="85" r="14" fill="#FFD54F" />
            <circle cx="135" cy="85" r="10" fill="#FFCA28" />
            <circle cx="135" cy="85" r="7" fill="#FFB300" />
            <circle cx="130" cy="105" r="12" fill="#FFD54F" />
            <circle cx="130" cy="105" r="8" fill="#FFCA28" />
            <rect x="10" y="120" width="140" height="8" rx="2" fill="#BDBDBD" />
          </svg>
        </div>
        <div class="mb-6 flex items-center gap-3">
          <div class="h-px flex-1 bg-[#e8943a]"></div>
          <h3 class="text-2xl font-bold whitespace-nowrap text-[#e8943a]">فرآیندهای صنفی</h3>
          <div class="h-px flex-1 bg-[#e8943a]"></div>
        </div>
        <button
          type="button"
          class="flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-700 transition hover:bg-gray-50"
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

      <!-- Commerce -->
      <div class="card-hover rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-sm">
        <div class="mb-6 flex justify-center">
          <svg viewBox="0 0 160 140" class="h-36 w-40">
            <rect x="20" y="60" width="60" height="50" rx="3" fill="#7E57C2" />
            <rect x="25" y="65" width="15" height="15" rx="1" fill="#B39DDB" />
            <rect x="45" y="65" width="15" height="15" rx="1" fill="#B39DDB" />
            <rect x="25" y="85" width="15" height="15" rx="1" fill="#B39DDB" />
            <rect x="45" y="85" width="15" height="15" rx="1" fill="#B39DDB" />
            <rect x="30" y="30" width="12" height="30" rx="2" fill="#9E9E9E" />
            <rect x="48" y="40" width="12" height="20" rx="2" fill="#9E9E9E" />
            <rect x="66" y="25" width="12" height="35" rx="2" fill="#9E9E9E" />
            <ellipse cx="36" cy="28" rx="8" ry="4" fill="#BDBDBD" />
            <ellipse cx="54" cy="38" rx="8" ry="4" fill="#BDBDBD" />
            <ellipse cx="72" cy="23" rx="8" ry="4" fill="#BDBDBD" />
            <circle cx="110" cy="80" r="20" fill="#5C6BC0" />
            <path
              d="M100 75 Q110 65 120 75 Q125 80 120 85 Q110 95 100 85 Q95 80 100 75Z"
              fill="#7986CB"
            />
            <path d="M105 80 L110 85 L118 75" stroke="white" stroke-width="2" fill="none" />
            <rect x="95" y="95" width="30" height="20" rx="3" fill="#42A5F5" />
            <rect x="100" y="100" width="8" height="3" rx="1" fill="white" />
            <rect x="100" y="106" width="15" height="3" rx="1" fill="white" opacity="0.7" />
            <rect x="10" y="110" width="140" height="8" rx="2" fill="#BDBDBD" />
          </svg>
        </div>
        <div class="mb-6 flex items-center gap-3">
          <div class="h-px flex-1 bg-[#1a3a5c]"></div>
          <h3 class="text-2xl font-bold whitespace-nowrap text-[#1a3a5c]">
            بازرگانی و بهره‌برداری
          </h3>
          <div class="h-px flex-1 bg-[#1a3a5c]"></div>
        </div>
        <button
          type="button"
          class="flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-700 transition hover:bg-gray-50"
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
    </div>
  </section>
</template>

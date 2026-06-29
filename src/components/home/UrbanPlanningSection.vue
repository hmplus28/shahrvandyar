<template>
  <section dir="rtl" class="mx-auto max-w-7xl px-4 py-8">
    <div class="mb-8 flex items-center">
      <span class="section-title-bg rounded-r-lg px-6 py-2 text-lg font-bold text-white">
        ثبت درخواست های شهرسازی
      </span>
      <div
        class="mx-4 h-px flex-1 bg-gradient-to-l from-transparent via-[#2a9d8f] to-transparent"
      ></div>
      <span class="mx-4 whitespace-nowrap text-sm text-gray-500"
        >در چه مرحله‌ای از ساخت هستید؟</span
      >
      <div
        class="mr-4 h-px flex-1 bg-gradient-to-l from-transparent via-[#2a9d8f] to-transparent"
      ></div>
    </div>

    <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      <!-- Before Construction -->
      <div class="card-hover rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <div class="mb-4 flex justify-center">
          <div class="icon-box flex items-center justify-center">
            <svg viewBox="0 0 120 120" class="h-full w-full">
              <rect x="20" y="60" width="80" height="40" rx="4" fill="#4CAF50" opacity="0.8" />
              <rect x="25" y="55" width="70" height="10" rx="2" fill="#388E3C" />
              <circle cx="90" cy="75" r="15" fill="#81C784" />
              <line x1="85" y1="70" x2="95" y2="80" stroke="white" stroke-width="2" />
              <line x1="95" y1="70" x2="85" y2="80" stroke="white" stroke-width="2" />
              <rect x="40" y="70" width="30" height="5" rx="2" fill="white" opacity="0.5" />
              <rect x="40" y="80" width="20" height="5" rx="2" fill="white" opacity="0.5" />
              <rect x="55" y="45" width="10" height="20" fill="#78909C" />
              <circle cx="60" cy="42" r="5" fill="#FFC107" />
            </svg>
          </div>
        </div>
        <div class="mb-6 flex items-center gap-3">
          <div class="h-px flex-1 bg-[#2a9d8f]"></div>
          <h3 class="text-xl font-bold whitespace-nowrap text-[#2a9d8f]">پیش از ساخت</h3>
          <div class="h-px flex-1 bg-[#2a9d8f]"></div>
        </div>
        <div class="space-y-0">
          <a
            href="#"
            class="sub-item flex items-center justify-between rounded-lg px-2 py-3 text-sm text-gray-700 hover:text-[#2a9d8f]"
          >
            <span class="flex items-center gap-2">
              <svg
                class="h-4 w-4 text-[#2a9d8f]"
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
              صدور پروانه
            </span>
          </a>
          <a
            href="#"
            class="sub-item flex items-center justify-between rounded-lg px-2 py-3 text-sm text-gray-700 hover:text-[#2a9d8f]"
          >
            <span class="flex items-center gap-2">
              <span class="h-3 w-3 rounded-full bg-[#2a9d8f]"></span>
              توقف مجوز کسب و پیشه
            </span>
          </a>
          <a
            href="#"
            class="sub-item flex items-center justify-between rounded-lg px-2 py-3 text-sm text-gray-700 hover:text-[#2a9d8f]"
          >
            <span class="flex items-center gap-2">
              <svg
                class="h-4 w-4 text-[#2a9d8f]"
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
              دریافت مفاصا
            </span>
          </a>
        </div>
      </div>

      <!-- Under Construction -->
      <div class="card-hover rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <div class="mb-4 flex justify-center">
          <div class="icon-box flex items-center justify-center">
            <svg viewBox="0 0 120 120" class="h-full w-full">
              <rect x="15" y="50" width="45" height="50" rx="3" fill="#64B5F6" />
              <rect x="20" y="55" width="12" height="12" rx="1" fill="#BBDEFB" />
              <rect x="37" y="55" width="12" height="12" rx="1" fill="#BBDEFB" />
              <rect x="20" y="72" width="12" height="12" rx="1" fill="#BBDEFB" />
              <rect x="37" y="72" width="12" height="12" rx="1" fill="#BBDEFB" />
              <rect x="20" y="89" width="12" height="11" rx="1" fill="#BBDEFB" />
              <rect x="37" y="89" width="12" height="11" rx="1" fill="#BBDEFB" />
              <rect x="70" y="30" width="35" height="70" rx="3" fill="#42A5F5" />
              <rect x="75" y="35" width="10" height="10" rx="1" fill="#BBDEFB" />
              <rect x="90" y="35" width="10" height="10" rx="1" fill="#BBDEFB" />
              <rect x="75" y="50" width="10" height="10" rx="1" fill="#BBDEFB" />
              <rect x="90" y="50" width="10" height="10" rx="1" fill="#BBDEFB" />
              <rect x="75" y="65" width="10" height="10" rx="1" fill="#BBDEFB" />
              <rect x="90" y="65" width="10" height="10" rx="1" fill="#BBDEFB" />
              <line x1="55" y1="20" x2="55" y2="50" stroke="#78909C" stroke-width="3" />
              <line x1="45" y1="20" x2="65" y2="20" stroke="#78909C" stroke-width="3" />
              <line x1="65" y1="20" x2="65" y2="35" stroke="#78909C" stroke-width="2" />
              <polygon points="60,35 70,35 65,42" fill="#FFA726" />
              <rect x="10" y="100" width="100" height="8" rx="2" fill="#90A4AE" />
            </svg>
          </div>
        </div>
        <div class="mb-6 flex items-center gap-3">
          <div class="h-px flex-1 bg-[#1a3a5c]"></div>
          <h3 class="text-xl font-bold whitespace-nowrap text-[#1a3a5c]">در حال ساخت</h3>
          <div class="h-px flex-1 bg-[#1a3a5c]"></div>
        </div>
        <div class="space-y-0">
          <a
            href="#"
            class="sub-item flex items-center justify-between rounded-lg px-2 py-3 text-sm text-gray-700 hover:text-[#1a3a5c]"
          >
            <span class="flex items-center gap-2">
              <svg
                class="h-4 w-4 text-[#1a3a5c]"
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
              تمدید/ تجدید پروانه
            </span>
            <svg
              class="h-4 w-4 text-gray-400"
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
          </a>
          <a
            href="#"
            class="sub-item flex items-center justify-between rounded-lg px-2 py-3 text-sm text-gray-700 hover:text-[#1a3a5c]"
          >
            <span class="flex items-center gap-2">
              <svg
                class="h-4 w-4 text-[#1a3a5c]"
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
              اصلاح پروانه
            </span>
            <svg
              class="h-4 w-4 text-gray-400"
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
          </a>
          <a
            href="#"
            class="sub-item flex items-center justify-between rounded-lg px-2 py-3 text-sm text-gray-700 hover:text-[#1a3a5c]"
          >
            <span class="flex items-center gap-2">
              <svg
                class="h-4 w-4 text-[#1a3a5c]"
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
              عدم خلاف
            </span>
            <svg
              class="h-4 w-4 text-gray-400"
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
          </a>
        </div>
      </div>

      <!-- After Construction -->
      <div class="card-hover rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <div class="mb-4 flex justify-center">
          <div class="icon-box flex items-center justify-center">
            <svg viewBox="0 0 120 120" class="h-full w-full">
              <rect x="25" y="35" width="50" height="65" rx="3" fill="#FFB74D" />
              <rect x="30" y="40" width="12" height="12" rx="1" fill="#FFF3E0" />
              <rect x="47" y="40" width="12" height="12" rx="1" fill="#FFF3E0" />
              <rect x="30" y="57" width="12" height="12" rx="1" fill="#FFF3E0" />
              <rect x="47" y="57" width="12" height="12" rx="1" fill="#FFF3E0" />
              <rect x="30" y="74" width="12" height="12" rx="1" fill="#FFF3E0" />
              <rect x="47" y="74" width="12" height="12" rx="1" fill="#FFF3E0" />
              <rect x="35" y="91" width="15" height="9" rx="1" fill="#8D6E63" />
              <polygon points="20,35 50,15 80,35" fill="#E65100" />
              <rect x="75" y="55" width="25" height="45" rx="3" fill="#90A4AE" />
              <rect x="80" y="60" width="8" height="8" rx="1" fill="#CFD8DC" />
              <rect x="80" y="73" width="8" height="8" rx="1" fill="#CFD8DC" />
              <rect x="80" y="86" width="8" height="8" rx="1" fill="#CFD8DC" />
              <circle cx="90" cy="80" r="12" fill="#FFD54F" />
              <path d="M86 80 L89 83 L94 77" stroke="white" stroke-width="2" fill="none" />
              <rect x="10" y="100" width="100" height="8" rx="2" fill="#BDBDBD" />
            </svg>
          </div>
        </div>
        <div class="mb-6 flex items-center gap-3">
          <div class="h-px flex-1 bg-[#e8943a]"></div>
          <h3 class="text-xl font-bold whitespace-nowrap text-[#e8943a]">پس از ساخت</h3>
          <div class="h-px flex-1 bg-[#e8943a]"></div>
        </div>
        <div class="space-y-0">
          <a
            href="#"
            class="sub-item flex items-center justify-between rounded-lg px-2 py-3 text-sm text-gray-700 hover:text-[#e8943a]"
          >
            <span class="flex items-center gap-2">
              <svg
                class="h-4 w-4 text-[#e8943a]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                />
              </svg>
              توسعه بنا/اضافه اشکوب
            </span>
            <svg
              class="h-4 w-4 text-gray-400"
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
          </a>
          <a
            href="#"
            class="sub-item flex items-center justify-between rounded-lg px-2 py-3 text-sm text-gray-700 hover:text-[#e8943a]"
          >
            <span class="flex items-center gap-2">
              <svg
                class="h-4 w-4 text-[#e8943a]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                />
              </svg>
              پایان کار
            </span>
            <svg
              class="h-4 w-4 text-gray-400"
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
          </a>
          <a
            href="#"
            class="sub-item flex items-center justify-between rounded-lg px-2 py-3 text-sm text-gray-700 hover:text-[#e8943a]"
          >
            <span class="flex items-center gap-2">
              <svg
                class="h-4 w-4 text-[#e8943a]"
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
              تعلیق مجوز کسب و پیشه
            </span>
            <svg
              class="h-4 w-4 text-gray-400"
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
          </a>
        </div>
      </div>

      <!-- Other Requests -->
      <div class="card-hover rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <div class="mb-4 flex justify-center">
          <div class="icon-box flex items-center justify-center">
            <svg viewBox="0 0 120 120" class="h-full w-full">
              <rect x="20" y="40" width="80" height="55" rx="5" fill="#64B5F6" />
              <rect x="25" y="35" width="70" height="10" rx="3" fill="#42A5F5" />
              <rect x="50" y="30" width="20" height="10" rx="2" fill="#CE93D8" />
              <rect x="30" y="55" width="25" height="15" rx="2" fill="#BBDEFB" />
              <rect x="65" y="55" width="25" height="15" rx="2" fill="#BBDEFB" />
              <rect x="30" y="75" width="60" height="12" rx="2" fill="#90CAF9" />
              <circle cx="60" cy="68" r="8" fill="#FFD54F" />
              <rect x="57" y="65" width="6" height="6" rx="1" fill="white" />
              <rect x="10" y="95" width="100" height="8" rx="2" fill="#BDBDBD" />
            </svg>
          </div>
        </div>
        <div class="mb-6 flex items-center gap-3">
          <div class="h-px flex-1 bg-[#1a6fa0]"></div>
          <h3 class="text-xl font-bold whitespace-nowrap text-[#1a6fa0]">سایر درخواست‌ها</h3>
          <div class="h-px flex-1 bg-[#1a6fa0]"></div>
        </div>
        <div class="space-y-0">
          <a
            href="#"
            class="sub-item flex items-center justify-between rounded-lg px-2 py-3 text-sm text-gray-700 hover:text-[#1a6fa0]"
          >
            <span class="flex items-center gap-2">
              <svg
                class="h-5 w-5 text-[#1a6fa0]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              استعلام
            </span>
            <svg
              class="h-4 w-4 text-gray-400"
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
          </a>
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

.icon-box {
  width: 90px;
  height: 90px;
  padding: 8px;
  border-radius: 50%;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  box-shadow: inset 0 2px 8px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s ease;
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

.card-hover:hover .icon-box {
  transform: scale(1.05) rotate(-3deg);
}

.sub-item {
  position: relative;
  overflow: hidden;
}

.sub-item::before {
  content: '';
  position: absolute;
  top: 0;
  right: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(42, 157, 143, 0.05), transparent);
  transition: right 0.5s ease;
}

.sub-item:hover::before {
  right: 100%;
}

.sub-item:hover svg:last-child {
  color: currentColor;
  transform: translateX(-4px);
}

.sub-item svg {
  transition: all 0.2s ease;
}

@media (max-width: 640px) {
  .icon-box {
    width: 70px;
    height: 70px;
  }
}
</style>

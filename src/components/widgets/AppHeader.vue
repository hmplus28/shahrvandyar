<template>
  <header class="bg-white shadow-sm">
    <div class="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
      <div class="flex items-center gap-3">
        <router-link to="/" class="text-right">
          <h1 class="text-3xl font-bold text-[#2a9d8f]" style="font-size: 2rem">شهروندیار</h1>
          <p class="text-sm text-gray-500">خدمتگزار هوشمند شهر</p>
        </router-link>
      </div>

      <div class="mx-8 max-w-xl flex-1">
        <div class="relative">
          <input
            type="text"
            placeholder="جستجو در سایت (صفحه، خدمت، عوارض...)"
            class="search-input w-full rounded-full border border-gray-300 py-2.5 pr-12 pl-5 text-sm focus:border-[#2a9d8f] focus:ring-1 focus:ring-[#2a9d8f] focus:outline-none"
          />
          <button
            type="button"
            class="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400 hover:text-[#2a9d8f]"
          >
            <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </button>
        </div>
      </div>

      <router-link
        to="/login"
        class="flex items-center gap-2 rounded-full border border-gray-300 px-5 py-2 text-sm text-gray-700 transition hover:bg-gray-50"
      >
        <svg class="h-5 w-5 text-[#2a9d8f]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
          />
        </svg>
        ورود / ثبت نام
      </router-link>
    </div>
  </header>
</template>

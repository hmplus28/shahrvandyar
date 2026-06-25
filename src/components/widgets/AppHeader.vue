<template>
  <header class="bg-white border-b">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-primary-700 rounded-xl flex items-center justify-center">
            <span class="text-white text-2xl font-bold">ش</span>
          </div>
          <div>
            <div class="text-xl font-bold text-primary-800">شهروندیار</div>
            <div class="text-[10px] text-gray-500 -mt-1">خدمات هوشمند شهر</div>
          </div>
        </div>

        <div class="flex-1 max-w-md mx-8 hidden md:block">
          <div class="relative">
            <input
              type="text"
              placeholder="جستجو در سایت (صفحه، خدمت، عوارض...)"
              class="w-full bg-gray-100 border border-gray-200 rounded-full py-2.5 pr-4 pl-10 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <i class="pi pi-search absolute left-4 top-3 text-gray-400"></i>
          </div>
        </div>

        <div class="flex items-center gap-3">
          <router-link
            to="/login"
            class="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 hover:text-primary-700 transition-colors"
          >
            <i class="pi pi-user text-lg"></i>
            <span>ورود / ثبت نام</span>
          </router-link>
        </div>
      </div>
    </div>
  </header>
</template>

<template>
  <footer class="bg-primary-900 text-white/90 pt-12 pb-8 mt-16">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 gap-8 md:grid-cols-4">
        <div>
          <div class="mb-4 flex items-center gap-2">
            <div class="flex h-8 w-8 items-center justify-center rounded-lg bg-white/20">
              <span class="font-bold">ش</span>
            </div>
            <span class="text-lg font-bold">شهروندیار</span>
          </div>
          <p class="text-sm leading-relaxed text-white/70">
            سامانه یکپارچه خدمات شهری هوشمند برای شهروندان. پرداخت عوارض، درخواست خدمات شهرسازی و
            گزارشات مردمی به صورت آنلاین.
          </p>
        </div>

        <div>
          <h4 class="mb-4 font-semibold text-white">دسترسی سریع</h4>
          <ul class="space-y-2 text-sm">
            <li>
              <router-link to="/" class="transition hover:text-white">صفحه اصلی</router-link>
            </li>
            <li>
              <router-link to="/login" class="transition hover:text-white"
                >ورود به سامانه</router-link
              >
            </li>
            <li><a href="#" class="transition hover:text-white">ثبت درخواست شهرسازی</a></li>
            <li><a href="#" class="transition hover:text-white">پرداخت عوارض</a></li>
          </ul>
        </div>

        <div>
          <h4 class="mb-4 font-semibold text-white">خدمات</h4>
          <ul class="space-y-2 text-sm">
            <li><a href="#" class="transition hover:text-white">گزارش مردمی (۱۳۷)</a></li>
            <li><a href="#" class="transition hover:text-white">درخواست پروانه ساخت</a></li>
            <li><a href="#" class="transition hover:text-white">پرداخت عوارض نوسازی</a></li>
            <li><a href="#" class="transition hover:text-white">رهگیری فیش</a></li>
          </ul>
        </div>

        <div>
          <h4 class="mb-4 font-semibold text-white">تماس با ما</h4>
          <div class="space-y-2 text-sm">
            <div class="flex items-center gap-2">
              <i class="pi pi-phone"></i>
              <span>۰۵۴۳-۳۱۲۷۰۰</span>
            </div>
            <div class="flex items-center gap-2">
              <i class="pi pi-envelope"></i>
              <span>info@shahrvandyar.ir</span>
            </div>
            <div class="mt-2 text-xs text-white/60">پشتیبانی: شنبه تا چهارشنبه ۸ تا ۱۶</div>
          </div>
        </div>
      </div>

      <div class="mt-10 border-t border-white/20 pt-6 text-center text-xs text-white/60">
        © {{ new Date().getFullYear() }} شهروندیار - تمامی حقوق محفوظ است. |
        <span class="cursor-pointer hover:text-white">حریم خصوصی</span> |
        <span class="cursor-pointer hover:text-white">شرایط استفاده</span>
      </div>
    </div>
  </footer>
</template>

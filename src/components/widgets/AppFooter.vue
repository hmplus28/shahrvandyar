<template>
  <footer class="bg-primary-900 text-white/90 pt-12 pb-8 mt-16">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div class="flex items-center gap-2 mb-4">
            <div class="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
              <span class="font-bold">ش</span>
            </div>
            <span class="font-bold text-lg">شهروندیار</span>
          </div>
          <p class="text-sm text-white/70 leading-relaxed">
            سامانه یکپارچه خدمات شهری هوشمند برای شهروندان. پرداخت عوارض، درخواست خدمات شهرسازی و
            گزارشات مردمی به صورت آنلاین.
          </p>
        </div>

        <div>
          <h4 class="font-semibold mb-4 text-white">دسترسی سریع</h4>
          <ul class="space-y-2 text-sm">
            <li>
              <router-link to="/" class="hover:text-white transition">صفحه اصلی</router-link>
            </li>
            <li>
              <router-link to="/login" class="hover:text-white transition"
                >ورود به سامانه</router-link
              >
            </li>
            <li><a href="#" class="hover:text-white transition">ثبت درخواست شهرسازی</a></li>
            <li><a href="#" class="hover:text-white transition">پرداخت عوارض</a></li>
          </ul>
        </div>

        <div>
          <h4 class="font-semibold mb-4 text-white">خدمات</h4>
          <ul class="space-y-2 text-sm">
            <li><a href="#" class="hover:text-white transition">گزارش مردمی (۱۳۷)</a></li>
            <li><a href="#" class="hover:text-white transition">درخواست پروانه ساخت</a></li>
            <li><a href="#" class="hover:text-white transition">پرداخت عوارض نوسازی</a></li>
            <li><a href="#" class="hover:text-white transition">رهگیری فیش</a></li>
          </ul>
        </div>

        <div>
          <h4 class="font-semibold mb-4 text-white">تماس با ما</h4>
          <div class="space-y-2 text-sm">
            <div class="flex items-center gap-2">
              <i class="pi pi-phone"></i>
              <span>۰۵۴۳-۳۱۲۷۰۰</span>
            </div>
            <div class="flex items-center gap-2">
              <i class="pi pi-envelope"></i>
              <span>info@shahrvandyar.ir</span>
            </div>
            <div class="text-xs text-white/60 mt-2">پشتیبانی: شنبه تا چهارشنبه ۸ تا ۱۶</div>
          </div>
        </div>
      </div>

      <div class="border-t border-white/20 mt-10 pt-6 text-center text-xs text-white/60">
        © {{ new Date().getFullYear() }} شهروندیار - تمامی حقوق محفوظ است. |
        <span class="hover:text-white cursor-pointer">حریم خصوصی</span> |
        <span class="hover:text-white cursor-pointer">شرایط استفاده</span>
      </div>
    </div>
  </footer>
</template>

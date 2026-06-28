<template>
  <footer class="footer-bg mt-12 text-white">
    <div class="mx-auto max-w-7xl px-4 py-12">
      <div class="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <h2 class="mb-2 text-4xl font-bold text-brand-teal">شهروندیار</h2>
          <p class="mb-4 text-lg text-gray-300">خدمتگزار هوشمند شهر</p>
          <p class="text-sm leading-7 text-gray-400">
            سامانه «شهروندیار» بستر یکپارچه ارائه خدمات شهرسازی و امور مرتبط با املاک و ساخت‌وساز به
            شهروندان است. در این سامانه، حفظ حریم خصوصی و امنیت اطلاعات در اولویت قرار داشته و
            دسترسی به اطلاعات مالکیت و جزئیات املاک صرفاً پس از احراز هویت معتبر و تنها برای مالک
            امکان‌پذیر است.
          </p>
        </div>

        <div>
          <h3 class="mb-4 text-lg font-bold">خدمات سامانه</h3>
          <ul class="space-y-3 text-sm text-gray-300">
            <li>
              <router-link to="/map" class="transition hover:text-brand-teal">نقشه</router-link>
            </li>
            <li>
              <router-link to="/requests" class="transition hover:text-brand-teal"
                >ثبت درخواست‌های شهرسازی</router-link
              >
            </li>
            <li>
              <router-link to="/payments" class="transition hover:text-brand-teal"
                >پرداخت عوارض</router-link
              >
            </li>
            <li>
              <router-link to="/reports" class="transition hover:text-brand-teal"
                >گزارش مردمی</router-link
              >
            </li>
            <li>
              <router-link to="/verify" class="transition hover:text-brand-teal"
                >تصدیق گواهی</router-link
              >
            </li>
            <li>
              <router-link to="/self-declare" class="transition hover:text-brand-teal"
                >خوداظهاری</router-link
              >
            </li>
            <li><a href="#" class="transition hover:text-brand-teal">کیف ملک</a></li>
            <li><a href="#" class="transition hover:text-brand-teal">پیام‌ها و ابلاغیه‌ها</a></li>
          </ul>
        </div>

        <div>
          <h3 class="mb-4 text-lg font-bold">لینک های مفید</h3>
          <ul class="space-y-3 text-sm text-gray-300">
            <li class="flex items-center gap-2">
              <span class="h-2 w-2 rounded-full bg-gray-400"></span>
              سازمان مناطق آزاد ایران
            </li>
            <li class="flex items-center gap-2">
              <span class="h-2 w-2 rounded-full bg-gray-400"></span>
              منطقه آزاد چابهار
            </li>
            <li class="flex items-center gap-2">
              <span class="h-2 w-2 rounded-full bg-gray-400"></span>
              شورای عالی مناطق آزاد
            </li>
            <li class="flex items-center gap-2">
              <span class="h-2 w-2 rounded-full bg-gray-400"></span>
              پایگاه خبری مناطق آزاد
            </li>
            <li class="flex items-center gap-2">
              <span class="h-2 w-2 rounded-full bg-gray-400"></span>
              سازمان سرمایه گذاری و کمک های اقتصادی و فنی
            </li>
          </ul>
        </div>

        <div>
          <h3 class="mb-4 text-lg font-bold">تماس با ما</h3>
          <ul class="space-y-3 text-sm text-gray-300">
            <li>۰۵۴۳۵۳۱۲۰۰</li>
            <li>۳۰۰۵۰۱۵</li>
            <li>۰۵۴۳۵۳۱۲۲۲۹</li>
            <li>info@cfzo.ir</li>
            <li>شورای عالی مناطق آزاد</li>
            <li>شناسه ملی سازمان: ۱۰۱۰۰۴۰۲۰۰</li>
          </ul>
        </div>
      </div>
    </div>
  </footer>
</template>

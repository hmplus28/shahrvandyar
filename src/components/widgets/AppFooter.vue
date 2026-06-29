<template>
  <footer dir="rtl" class="footer-bg mt-12 text-white font-vazir">
    <div class="mx-auto max-w-7xl px-4 py-12">
      <div class="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div class="col-span-1 sm:col-span-2 lg:col-span-1">
          <h2 class="mb-2 text-4xl font-bold text-[#2a9d8f]" style="font-size: 2.5rem">
            شهروندیار
          </h2>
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
              <a href="/map" class="flex items-center gap-2 transition hover:text-[#2a9d8f]">
                <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                  />
                </svg>
                نقشه
              </a>
            </li>
            <li>
              <a href="/requests" class="flex items-center gap-2 transition hover:text-[#2a9d8f]">
                <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                ثبت درخواست‌های شهرسازی
              </a>
            </li>
            <li>
              <a href="/payments" class="flex items-center gap-2 transition hover:text-[#2a9d8f]">
                <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
                پرداخت عوارض
              </a>
            </li>
            <li>
              <a href="/reports" class="flex items-center gap-2 transition hover:text-[#2a9d8f]">
                <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                گزارش مردمی
              </a>
            </li>
            <li>
              <a href="/verify" class="flex items-center gap-2 transition hover:text-[#2a9d8f]">
                <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                  />
                </svg>
                تصدیق گواهی
              </a>
            </li>
            <li>
              <a
                href="/self-declare"
                class="flex items-center gap-2 transition hover:text-[#2a9d8f]"
              >
                <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                خوداظهاری
              </a>
            </li>
            <li>
              <a href="#" class="flex items-center gap-2 transition hover:text-[#2a9d8f]">
                <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                  />
                </svg>
                کیف ملک
              </a>
            </li>
            <li>
              <a href="#" class="flex items-center gap-2 transition hover:text-[#2a9d8f]">
                <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                  />
                </svg>
                پیام‌ها و ابلاغیه‌ها
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 class="mb-4 text-lg font-bold">لینک های مفید</h3>
          <ul class="space-y-3 text-sm text-gray-300">
            <li>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                class="flex items-center gap-2 transition hover:text-[#2a9d8f]"
              >
                <span class="h-2 w-2 rounded-full bg-gray-400"></span>
                سازمان مناطق آزاد ایران
              </a>
            </li>
            <li>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                class="flex items-center gap-2 transition hover:text-[#2a9d8f]"
              >
                <span class="h-2 w-2 rounded-full bg-gray-400"></span>
                منطقه آزاد چابهار
              </a>
            </li>
            <li>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                class="flex items-center gap-2 transition hover:text-[#2a9d8f]"
              >
                <span class="h-2 w-2 rounded-full bg-gray-400"></span>
                شورای عالی مناطق آزاد
              </a>
            </li>
            <li>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                class="flex items-center gap-2 transition hover:text-[#2a9d8f]"
              >
                <span class="h-2 w-2 rounded-full bg-gray-400"></span>
                پایگاه خبری مناطق آزاد
              </a>
            </li>
            <li>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                class="flex items-center gap-2 transition hover:text-[#2a9d8f]"
              >
                <span class="h-2 w-2 rounded-full bg-gray-400"></span>
                سازمان سرمایه گذاری و کمک های اقتصادی و فنی
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 class="mb-4 text-lg font-bold">تماس با ما</h3>
          <ul class="space-y-3 text-sm text-gray-300">
            <li>
              <a
                href="tel:05435312000"
                class="contact-link flex items-center gap-2 transition hover:text-[#2a9d8f]"
              >
                <svg
                  class="h-4 w-4 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <span dir="ltr">۰۵۴-۳۵۳۱۲۰۰۰</span>
              </a>
            </li>
            <li>
              <a
                href="tel:3005015"
                class="contact-link flex items-center gap-2 transition hover:text-[#2a9d8f]"
              >
                <svg
                  class="h-4 w-4 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <span dir="ltr">۳۰۰۵۰۱۵</span>
              </a>
            </li>
            <li>
              <a
                href="tel:05435312229"
                class="contact-link flex items-center gap-2 transition hover:text-[#2a9d8f]"
              >
                <svg
                  class="h-4 w-4 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <span dir="ltr">۰۵۴-۳۵۳۱۲۲۲۹</span>
              </a>
            </li>
            <li>
              <a
                href="mailto:info@cfzo.ir"
                class="contact-link flex items-center gap-2 transition hover:text-[#2a9d8f]"
              >
                <svg
                  class="h-4 w-4 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <span dir="ltr">info@cfzo.ir</span>
              </a>
            </li>
            <li>
              <a
                href="https://maps.google.com/?q=شورای+عالی+مناطق+آزاد"
                target="_blank"
                rel="noopener noreferrer"
                class="contact-link flex items-center gap-2 transition hover:text-[#2a9d8f]"
              >
                <svg
                  class="h-4 w-4 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                شورای عالی مناطق آزاد
              </a>
            </li>
            <li class="flex items-center gap-2 text-gray-400">
              <svg
                class="h-4 w-4 flex-shrink-0"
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
              <span>شناسه ملی سازمان: <span dir="ltr">۱۰۱۰۰۴۰۲۰۰</span></span>
            </li>
          </ul>
        </div>
      </div>

      <div class="mt-10 border-t border-white/10 pt-6 text-center text-sm text-gray-400">
        <p>© {{ new Date().getFullYear() }} شهروندیار - تمامی حقوق محفوظ است</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
@import url('https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css');

.font-vazir {
  font-family: 'Vazirmatn', sans-serif;
}

.footer-bg {
  background: linear-gradient(135deg, #0a2e5c 0%, #083057 100%);
}

.contact-link {
  position: relative;
}

.contact-link:hover {
  transform: translateX(-4px);
}
</style>

<template>
  <section class="mx-auto max-w-7xl px-4 py-8">
    <div class="grid grid-cols-12 gap-4">
      <div class="relative col-span-8 overflow-hidden rounded-2xl" style="min-height: 400px">
        <img
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&h=600&fit=crop"
          alt="Construction"
          class="absolute inset-0 h-full w-full object-cover"
        />
        <div class="absolute inset-0 bg-gradient-to-l from-blue-200/80 to-transparent"></div>
        <div class="relative z-10 flex h-full flex-col justify-center px-12 text-right">
          <h2 class="mb-4 text-4xl font-bold text-[#0a2e5c]">انجام فرآیندهای شهرسازی</h2>
          <p class="mb-8 text-xl text-gray-700">بدون مراجعه حضوری</p>
          <button
            type="button"
            class="self-start rounded-full bg-white px-8 py-3 text-lg font-bold text-[#0a2e5c] shadow-lg transition hover:bg-gray-100"
          >
            ثبت درخواست شهرسازی
          </button>
        </div>
      </div>

      <div class="col-span-4 flex flex-col gap-4">
        <div class="relative flex-1 overflow-hidden rounded-2xl" style="min-height: 190px">
          <img
            src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=300&fit=crop"
            alt="Payment"
            class="absolute inset-0 h-full w-full object-cover"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          <div class="relative z-10 flex h-full flex-col justify-end p-6 text-right text-white">
            <h3 class="mb-1 text-2xl font-bold">پرداخت عوارض</h3>
            <p class="text-sm text-gray-200">عوارض ساختمان خود را مشاهده کن</p>
          </div>
        </div>

        <div class="relative flex-1 overflow-hidden rounded-2xl" style="min-height: 190px">
          <img
            src="https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600&h=300&fit=crop"
            alt="Report"
            class="absolute inset-0 h-full w-full object-cover"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          <div class="relative z-10 flex h-full flex-col justify-end p-6 text-right text-white">
            <div class="flex items-center gap-4">
              <div>
                <span class="text-4xl font-bold">۱۳۷</span>
                <h3 class="text-xl font-bold">گزارش مردمی</h3>
                <p class="text-sm text-gray-200">ثبت تخلفات ساختمانی و شهرسازی</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

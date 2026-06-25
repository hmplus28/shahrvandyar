<template>
  <div>
    <!-- Hero Section -->
    <div class="max-w-7xl mx-auto px-4 pt-8 pb-6">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <!-- Left Card: Payment -->
        <div class="lg:col-span-5">
          <div class="bg-white rounded-3xl shadow-sm border overflow-hidden h-full">
            <div class="p-6">
              <div class="flex items-center gap-4 mb-5">
                <div
                  class="w-14 h-14 bg-gradient-to-br from-primary-600 to-primary-700 rounded-2xl flex items-center justify-center shadow-inner"
                >
                  <i class="pi pi-mobile text-white text-3xl"></i>
                </div>
                <div>
                  <div class="font-bold text-xl text-gray-800">پرداخت عوارض</div>
                  <div class="text-gray-500 text-sm">عوارض ساختمان خود را مشاهده کن</div>
                </div>
              </div>

              <div class="bg-gradient-to-l from-primary-50 to-white rounded-2xl p-4 mb-4">
                <div class="text-sm text-gray-600 mb-1">شماره فیش یا شناسه پرداخت</div>
                <div class="flex gap-2">
                  <PInputText
                    v-model="paymentCode"
                    placeholder="مثال: ۱۴۰۳۱۲۳۴۵۶۷۸۹"
                    class="flex-1 !rounded-xl"
                  />
                  <PButton
                    label="پرداخت"
                    icon="pi pi-arrow-left"
                    icon-pos="left"
                    class="!rounded-xl !bg-primary-600 hover:!bg-primary-700 !px-6"
                    @click="goToPayments"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Hero: Construction Services -->
        <div class="lg:col-span-7">
          <div
            class="bg-white rounded-3xl shadow-sm border overflow-hidden relative h-full min-h-[260px]"
          >
            <div
              class="absolute inset-0 bg-[radial-gradient(#e0f2fe_0.8px,transparent_1px)] bg-[length:4px_4px]"
            ></div>

            <div class="relative p-8 flex flex-col h-full">
              <div class="flex-1">
                <div
                  class="inline-flex items-center gap-2 bg-primary-100 text-primary-700 text-xs font-medium px-3 py-1 rounded-full mb-4"
                >
                  <i class="pi pi-globe"></i>
                  <span>خدمات غیرحضوری</span>
                </div>

                <h1
                  class="text-3xl lg:text-4xl font-bold text-gray-800 leading-tight tracking-tight"
                >
                  انجام فرآیندهای شهرسازی<br />
                  <span class="text-primary-700">بدون مراجعه حضوری</span>
                </h1>
              </div>

              <div class="mt-auto pt-6">
                <PButton
                  label="ثبت درخواست شهرسازی"
                  icon="pi pi-arrow-left"
                  icon-pos="left"
                  size="large"
                  class="!rounded-2xl !bg-emerald-600 hover:!bg-emerald-700 !px-8 !py-3.5 !text-base shadow-lg"
                  @click="goToRequests"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Stats / Quick Actions -->
    <div class="max-w-7xl mx-auto px-4 pb-8">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div
          v-for="(stat, index) in quickStats"
          :key="index"
          class="bg-white border rounded-2xl p-5 flex items-center gap-4 cursor-pointer hover:shadow transition-all"
          @click="stat.action"
        >
          <div
            class="w-12 h-12 rounded-2xl flex-shrink-0 flex items-center justify-center"
            :class="stat.bg"
          >
            <i :class="stat.icon" class="text-2xl text-white"></i>
          </div>
          <div>
            <div class="font-bold text-2xl text-gray-800">{{ stat.number }}</div>
            <div class="text-sm text-gray-500">{{ stat.label }}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Construction Process Sections -->
    <div class="max-w-7xl mx-auto px-4 pb-10">
      <div class="flex items-end justify-between mb-6">
        <div>
          <div class="text-emerald-600 text-sm font-semibold tracking-wider">فرآیندهای شهرسازی</div>
          <h2 class="text-2xl font-bold text-gray-800">مراحل مختلف ساخت و ساز</h2>
        </div>
        <router-link
          to="/requests"
          class="hidden md:flex items-center text-sm text-primary-600 hover:text-primary-700 font-medium"
        >
          مشاهده همه درخواست‌ها <i class="pi pi-arrow-left mr-1"></i>
        </router-link>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <!-- Pre Construction -->
        <div class="service-card bg-white border rounded-3xl p-6">
          <div class="flex items-center gap-3 mb-5">
            <div
              class="w-11 h-11 bg-teal-100 text-teal-600 rounded-2xl flex items-center justify-center"
            >
              <i class="pi pi-file-edit text-2xl"></i>
            </div>
            <div class="font-bold text-lg text-gray-700">پیش از ساخت</div>
          </div>
          <ul class="space-y-2.5 text-sm text-gray-600">
            <li v-for="item in preConstructionItems" :key="item" class="flex items-center gap-2">
              <i class="pi pi-check-circle text-emerald-500"></i>
              <span>{{ item }}</span>
            </li>
          </ul>
          <div class="mt-6">
            <PButton
              label="ثبت درخواست"
              outlined
              class="!w-full !rounded-2xl !border-teal-600 !text-teal-700 hover:!bg-teal-50"
              @click="goToRequests"
            />
          </div>
        </div>

        <!-- During Construction -->
        <div class="service-card bg-white border rounded-3xl p-6">
          <div class="flex items-center gap-3 mb-5">
            <div
              class="w-11 h-11 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center"
            >
              <i class="pi pi-wrench text-2xl"></i>
            </div>
            <div class="font-bold text-lg text-gray-700">در حال ساخت</div>
          </div>
          <ul class="space-y-2.5 text-sm text-gray-600">
            <li v-for="item in duringConstructionItems" :key="item" class="flex items-center gap-2">
              <i class="pi pi-check-circle text-emerald-500"></i>
              <span>{{ item }}</span>
            </li>
          </ul>
          <div class="mt-6">
            <PButton
              label="ثبت درخواست"
              outlined
              class="!w-full !rounded-2xl !border-amber-600 !text-amber-700 hover:!bg-amber-50"
              @click="goToRequests"
            />
          </div>
        </div>

        <!-- Post Construction -->
        <div class="service-card bg-white border rounded-3xl p-6">
          <div class="flex items-center gap-3 mb-5">
            <div
              class="w-11 h-11 bg-sky-100 text-sky-600 rounded-2xl flex items-center justify-center"
            >
              <i class="pi pi-home text-2xl"></i>
            </div>
            <div class="font-bold text-lg text-gray-700">پس از ساخت</div>
          </div>
          <ul class="space-y-2.5 text-sm text-gray-600">
            <li v-for="item in postConstructionItems" :key="item" class="flex items-center gap-2">
              <i class="pi pi-check-circle text-emerald-500"></i>
              <span>{{ item }}</span>
            </li>
          </ul>
          <div class="mt-6">
            <PButton
              label="ثبت درخواست"
              outlined
              class="!w-full !rounded-2xl !border-sky-600 !text-sky-700 hover:!bg-sky-50"
              @click="goToRequests"
            />
          </div>
        </div>

        <!-- Other Requests -->
        <div class="service-card bg-white border rounded-3xl p-6">
          <div class="flex items-center gap-3 mb-5">
            <div
              class="w-11 h-11 bg-violet-100 text-violet-600 rounded-2xl flex items-center justify-center"
            >
              <i class="pi pi-folder text-2xl"></i>
            </div>
            <div class="font-bold text-lg text-gray-700">سایر درخواست‌ها</div>
          </div>
          <ul class="space-y-2.5 text-sm text-gray-600">
            <li v-for="item in otherRequestsItems" :key="item" class="flex items-center gap-2">
              <i class="pi pi-check-circle text-emerald-500"></i>
              <span>{{ item }}</span>
            </li>
          </ul>
          <div class="mt-6">
            <PButton
              label="ثبت درخواست"
              outlined
              class="!w-full !rounded-2xl !border-violet-600 !text-violet-700 hover:!bg-violet-50"
              @click="goToRequests"
            />
          </div>
        </div>
      </div>
    </div>

    <!-- Citizen Reports Section -->
    <div class="max-w-7xl mx-auto px-4 pb-12">
      <div
        class="bg-gradient-to-l from-emerald-600 to-teal-700 rounded-3xl p-8 text-white flex flex-col md:flex-row items-center gap-8"
      >
        <div class="flex-1">
          <div class="uppercase tracking-[2px] text-emerald-200 text-xs mb-2">گزارش مردمی</div>
          <h3 class="text-3xl font-bold mb-3">سامانه ۱۳۷</h3>
          <p class="text-emerald-100 max-w-md">
            مشکلات شهری، تخلفات ساختمانی و درخواست‌های شهروندی خود را به صورت آنلاین ثبت کنید.
          </p>
          <div class="mt-6">
            <PButton
              label="ثبت گزارش مردمی"
              class="!bg-white !text-emerald-700 hover:!bg-emerald-50 !rounded-2xl !px-8"
              @click="goToReports"
            />
          </div>
        </div>
        <div class="flex-shrink-0">
          <div class="bg-white/10 backdrop-blur rounded-2xl p-5 text-center w-[170px]">
            <div class="text-6xl font-bold text-white mb-1">۱۳۷</div>
            <div class="text-emerald-200 text-sm">گزارش مردمی</div>
            <div class="mt-3 text-xs">پاسخگویی ۲۴ ساعته</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Payment Services Section -->
    <div class="max-w-7xl mx-auto px-4 pb-12">
      <div class="flex items-center justify-between mb-6">
        <div>
          <div class="text-primary-600 text-sm font-semibold">پرداخت‌ها</div>
          <h2 class="text-2xl font-bold">پرداخت عوارض مختلف</h2>
        </div>
        <router-link to="/payments" class="text-sm flex items-center text-primary-600 font-medium">
          همه پرداخت‌ها <i class="pi pi-arrow-left mr-1"></i>
        </router-link>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div
          v-for="(service, idx) in paymentServices"
          :key="idx"
          class="service-card group bg-white border hover:border-primary-200 rounded-3xl p-6 cursor-pointer"
          @click="goToPayments"
        >
          <div class="flex justify-between items-start">
            <div
              :class="service.iconBg"
              class="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
            >
              <i :class="service.icon" class="text-3xl text-white"></i>
            </div>
            <i class="pi pi-arrow-left text-gray-300 group-hover:text-primary-500 transition"></i>
          </div>
          <div class="font-semibold text-lg mb-1 text-gray-800">{{ service.title }}</div>
          <div class="text-sm text-gray-500">{{ service.desc }}</div>
        </div>
      </div>
    </div>

    <!-- FAQ Section -->
    <div class="max-w-4xl mx-auto px-4 pb-16">
      <div class="text-center mb-8">
        <div class="text-primary-600 text-sm font-semibold">سوالات متداول</div>
        <h2 class="text-2xl font-bold">پاسخ سوالات شما</h2>
      </div>

      <PAccordion :active-index="0" class="shadow-sm">
        <PAccordionTab header="سامانه شهروندیار چیست؟">
          <p class="text-gray-600 leading-relaxed">
            شهروندیار درگاه خدمات هوشمند یکپارچه مدیریت شهری است که تمامی خدمات شهرداری اعم از خدمات
            شهرسازی، پرداخت عوارض، ثبت گزارش‌های مردمی (مانند سامانه ۱۳۷) و استعلامات را به صورت
            آنلاین و بدون نیاز به مراجعه حضوری به شهروندان ارائه می‌دهد.
          </p>
        </PAccordionTab>
        <PAccordionTab header="چگونه درخواست شهرسازی ثبت کنم؟">
          <p class="text-gray-600 leading-relaxed">
            از بخش «ثبت درخواست شهرسازی» در منوی بالا یا از کارت‌های موجود در صفحه اصلی، نوع درخواست
            مورد نظر خود را انتخاب کنید و فرم مربوطه را تکمیل نمایید. پس از ثبت، کد پیگیری برای شما
            ارسال خواهد شد.
          </p>
        </PAccordionTab>
        <PAccordionTab header="آیا برای استفاده از خدمات نیاز به ثبت‌نام دارم؟">
          <p class="text-gray-600 leading-relaxed">
            بله. برای ثبت درخواست، پرداخت عوارض و مشاهده سوابق خود، نیاز به ثبت‌نام و ورود به سامانه
            دارید. ثبت‌نام با شماره موبایل و کد ملی امکان‌پذیر است.
          </p>
        </PAccordionTab>
        <PAccordionTab header="چگونه عوارض خود را پرداخت کنم؟">
          <p class="text-gray-600 leading-relaxed">
            از بخش «پرداخت عوارض» می‌توانید با وارد کردن شماره فیش یا شناسه پرداخت، عوارض خود را
            مشاهده و به صورت آنلاین پرداخت کنید. همچنین امکان رهگیری فیش‌های قبلی وجود دارد.
          </p>
        </PAccordionTab>
      </PAccordion>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

defineOptions({
  name: 'HomeIndexPage',
})

const router = useRouter()
const paymentCode = ref('')

const quickStats = [
  {
    number: '۲۴/۷',
    label: 'پشتیبانی آنلاین',
    icon: 'pi pi-headset',
    bg: 'bg-emerald-500',
    action: () => router.push('/reports'),
  },
  {
    number: '۱۳۷',
    label: 'گزارش مردمی',
    icon: 'pi pi-megaphone',
    bg: 'bg-amber-500',
    action: () => router.push('/reports'),
  },
  {
    number: '۸۵۰+',
    label: 'درخواست امروز',
    icon: 'pi pi-file',
    bg: 'bg-primary-600',
    action: () => router.push('/requests'),
  },
  {
    number: '۹۸٪',
    label: 'رضایت شهروندان',
    icon: 'pi pi-heart',
    bg: 'bg-rose-500',
    action: () => {},
  },
]

const preConstructionItems = [
  'صدور پروانه',
  'توقف مجوز کسب و پیشه',
  'دریافت مفاصا',
  'توسعه بنا / اضافه اشکوب',
]

const duringConstructionItems = ['تمدید / تجدید پروانه', 'اصلاح پروانه', 'عدم خلاف', 'تجدید پروانه']

const postConstructionItems = ['پایان کار', 'تعلیق مجوز کسب و پیشه', 'پایان کار ساختمانی']

const otherRequestsItems = ['استعلام دفتر خانه', 'استعلام بانک', 'اداره برق', 'دادگستری']

const paymentServices = [
  {
    title: 'رهگیری فیش',
    desc: 'پیگیری وضعیت فیش‌های پرداخت شده',
    icon: 'pi pi-search',
    iconBg: 'bg-sky-500',
  },
  {
    title: 'عوارض کسب و پیشه',
    desc: 'پرداخت عوارض مشاغل و کسب و کار',
    icon: 'pi pi-briefcase',
    iconBg: 'bg-amber-500',
  },
  {
    title: 'عوارض درآمدی',
    desc: 'پرداخت عوارض درآمدی شهرداری',
    icon: 'pi pi-chart-line',
    iconBg: 'bg-emerald-500',
  },
  {
    title: 'عوارض نوسازی',
    desc: 'پرداخت عوارض نوسازی ساختمان',
    icon: 'pi pi-home',
    iconBg: 'bg-violet-500',
  },
]

const goToPayments = () => router.push('/payments')
const goToRequests = () => router.push('/requests')
const goToReports = () => router.push('/reports')
</script>

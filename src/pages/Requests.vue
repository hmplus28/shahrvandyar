<template>
  <div dir="rtl" class="mx-auto max-w-7xl px-4 py-10 font-vazir">
    <div class="mb-10 flex items-center">
      <span class="section-title-bg rounded-r-lg px-6 py-2 text-lg font-bold text-white">
        ثبت درخواست‌های شهرسازی
      </span>
      <div
        class="mx-4 h-px flex-1 bg-gradient-to-l from-transparent via-[#0a2e5c] to-transparent"
      ></div>
      <span class="mx-4 whitespace-nowrap text-sm text-gray-500">
        فرآیندهای ساخت و ساز را به صورت غیرحضوری انجام دهید
      </span>
      <div
        class="mr-4 h-px flex-1 bg-gradient-to-l from-transparent via-[#0a2e5c] to-transparent"
      ></div>
    </div>

    <div class="grid grid-cols-1 gap-6 md:grid-cols-3">
      <div
        v-for="(cat, idx) in requestCategories"
        :key="idx"
        class="card-hover group flex flex-col overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm"
      >
        <div class="h-1.5 w-full" :class="cat.accentBar"></div>

        <div class="flex flex-1 flex-col p-8">
          <div class="mb-6 flex items-center gap-4">
            <div class="relative">
              <div
                class="absolute inset-0 rounded-2xl opacity-20 blur-xl"
                :class="cat.iconBg"
              ></div>
              <div
                class="relative flex h-16 w-16 items-center justify-center rounded-2xl"
                :class="cat.iconBg"
              >
                <div v-html="cat.icon" class="h-8 w-8 text-white"></div>
              </div>
            </div>
            <div class="flex-1">
              <div class="text-xl font-bold text-[#0a2e5c]">{{ cat.title }}</div>
              <div class="mt-1 flex items-center gap-2 text-sm text-gray-500">
                <span class="flex h-2 w-2 rounded-full" :class="cat.dotColor"></span>
                {{ cat.count }} درخواست فعال
              </div>
            </div>
          </div>

          <div class="mb-6 flex-1 space-y-3">
            <div
              v-for="item in cat.items"
              :key="item"
              class="flex items-center gap-3 rounded-xl bg-gray-50 px-4 py-3 transition-all hover:bg-gray-100"
            >
              <svg
                class="h-4 w-4 flex-shrink-0"
                :class="cat.iconColor"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span class="text-sm text-gray-700">{{ item }}</span>
            </div>
          </div>

          <button
            class="group/btn relative mt-auto w-full overflow-hidden rounded-2xl px-6 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:shadow-lg"
            :class="cat.btnClass"
            @click="showRequestDialog(cat)"
          >
            <span class="relative z-10 flex items-center justify-center gap-2">
              ثبت {{ cat.title }}
              <svg
                class="h-4 w-4 transition-transform group-hover/btn:-translate-x-1"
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
            </span>
            <div
              class="absolute inset-0 -translate-x-full bg-white/20 transition-transform duration-300 group-hover/btn:translate-x-0"
            ></div>
          </button>
        </div>
      </div>
    </div>

    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="dialogVisible"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
        @click.self="dialogVisible = false"
      >
        <Transition
          enter-active-class="transition duration-300 ease-out"
          enter-from-class="scale-95 opacity-0"
          enter-to-class="scale-100 opacity-100"
          leave-active-class="transition duration-200 ease-in"
          leave-from-class="scale-100 opacity-100"
          leave-to-class="scale-95 opacity-0"
        >
          <div
            v-if="dialogVisible"
            class="w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl"
          >
            <div class="relative px-8 py-6 text-white" :class="selectedCategory?.headerBg">
              <button
                class="absolute top-4 left-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/20 transition hover:bg-white/30"
                @click="dialogVisible = false"
              >
                <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
              <div class="flex items-center gap-3">
                <div class="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20">
                  <div v-html="selectedCategory?.icon" class="h-6 w-6 text-white"></div>
                </div>
                <div>
                  <div class="text-xl font-bold">ثبت درخواست</div>
                  <div class="text-sm opacity-90">{{ selectedCategory?.title }}</div>
                </div>
              </div>
            </div>

            <div class="space-y-5 p-8">
              <div>
                <label class="mb-2 block text-sm font-medium text-gray-700">نوع درخواست</label>
                <input
                  v-model="requestForm.type"
                  type="text"
                  readonly
                  class="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-700"
                />
              </div>

              <div>
                <label class="mb-2 block text-sm font-medium text-gray-700">توضیحات</label>
                <textarea
                  v-model="requestForm.description"
                  rows="4"
                  placeholder="توضیحات درخواست خود را بنویسید..."
                  class="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm transition focus:border-[#0a2e5c] focus:ring-1 focus:ring-[#0a2e5c] focus:outline-none"
                ></textarea>
              </div>

              <div>
                <label class="mb-2 block text-sm font-medium text-gray-700">
                  شماره پلاک ثبتی
                  <span class="text-xs text-gray-400">(اختیاری)</span>
                </label>
                <input
                  v-model="requestForm.plate"
                  type="text"
                  placeholder="مثال: ۱۲۳/۴۵۶"
                  class="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm transition focus:border-[#0a2e5c] focus:ring-1 focus:ring-[#0a2e5c] focus:outline-none"
                />
              </div>
            </div>

            <div class="flex gap-3 border-t border-gray-100 bg-gray-50 px-8 py-5">
              <button
                class="flex-1 rounded-xl bg-gray-200 px-6 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-300"
                @click="dialogVisible = false"
              >
                انصراف
              </button>
              <button
                class="flex-1 rounded-xl px-6 py-3 text-sm font-bold text-white transition hover:shadow-lg disabled:opacity-60"
                :class="selectedCategory?.btnClass"
                :disabled="submitting"
                @click="submitRequest"
              >
                {{ submitting ? 'در حال ثبت...' : 'ثبت درخواست' }}
              </button>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useToast } from 'primevue/usetoast'

defineOptions({
  name: 'CityRequestsPage',
})

interface RequestCategory {
  title: string
  icon: string
  iconBg: string
  iconColor: string
  accentBar: string
  headerBg: string
  btnClass: string
  dotColor: string
  count: number
  items: string[]
}

const toast = useToast()

const requestCategories = ref<RequestCategory[]>([
  {
    title: 'پیش از ساخت',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>',
    iconBg: 'bg-gradient-to-br from-[#0a2e5c] to-[#1a4a7a]',
    iconColor: 'text-[#0a2e5c]',
    accentBar: 'bg-gradient-to-l from-[#0a2e5c] to-[#1a4a7a]',
    headerBg: 'bg-gradient-to-l from-[#0a2e5c] to-[#1a4a7a]',
    btnClass:
      'bg-gradient-to-l from-[#0a2e5c] to-[#1a4a7a] hover:from-[#0d3a70] hover:to-[#1f5a8e]',
    dotColor: 'bg-[#0a2e5c]',
    count: 124,
    items: ['صدور پروانه ساخت', 'توسعه بنا', 'اضافه اشکوب', 'مجوز کسب و پیشه'],
  },
  {
    title: 'در حال ساخت',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>',
    iconBg: 'bg-gradient-to-br from-[#1a6fa0] to-[#2a8fc0]',
    iconColor: 'text-[#1a6fa0]',
    accentBar: 'bg-gradient-to-l from-[#1a6fa0] to-[#2a8fc0]',
    headerBg: 'bg-gradient-to-l from-[#1a6fa0] to-[#2a8fc0]',
    btnClass:
      'bg-gradient-to-l from-[#1a6fa0] to-[#2a8fc0] hover:from-[#1f7db0] hover:to-[#30a0d0]',
    dotColor: 'bg-[#1a6fa0]',
    count: 87,
    items: ['تمدید پروانه', 'اصلاح پروانه', 'عدم خلاف', 'تجدید پروانه'],
  },
  {
    title: 'پس از ساخت',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>',
    iconBg: 'bg-gradient-to-br from-[#2a9d8f] to-[#3ab8a8]',
    iconColor: 'text-[#2a9d8f]',
    accentBar: 'bg-gradient-to-l from-[#2a9d8f] to-[#3ab8a8]',
    headerBg: 'bg-gradient-to-l from-[#2a9d8f] to-[#3ab8a8]',
    btnClass:
      'bg-gradient-to-l from-[#2a9d8f] to-[#3ab8a8] hover:from-[#238b7e] hover:to-[#30a898]',
    dotColor: 'bg-[#2a9d8f]',
    count: 56,
    items: ['پایان کار', 'تعلیق مجوز', 'دریافت مفاصا'],
  },
])

const dialogVisible = ref(false)
const selectedCategory = ref<RequestCategory | null>(null)
const submitting = ref(false)

const requestForm = ref({
  type: '',
  description: '',
  plate: '',
})

const showRequestDialog = (cat: RequestCategory) => {
  selectedCategory.value = cat
  requestForm.value = { type: cat.title, description: '', plate: '' }
  dialogVisible.value = true
}

const submitRequest = () => {
  submitting.value = true
  setTimeout(() => {
    submitting.value = false
    dialogVisible.value = false
    toast.add({
      severity: 'success',
      summary: 'درخواست ثبت شد',
      detail: 'کد پیگیری: SHV-' + Math.floor(100000 + Math.random() * 900000),
      life: 5000,
    })
    requestForm.value = { type: '', description: '', plate: '' }
  }, 900)
}
</script>

<style scoped>
@import url('https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css');

.font-vazir {
  font-family: 'Vazirmatn', sans-serif;
}

.section-title-bg {
  background: linear-gradient(135deg, #0a2e5c 0%, #1a4a7a 100%);
  box-shadow: 0 4px 12px rgba(10, 46, 92, 0.3);
}

.card-hover {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.card-hover:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(10, 46, 92, 0.12);
}
</style>

<template>
  <div class="max-w-5xl mx-auto px-4 py-10">
    <h1 class="text-3xl font-bold mb-2">پرداخت عوارض</h1>
    <p class="text-gray-500 mb-8">عوارض خود را به صورت آنلاین پرداخت کنید</p>

    <div class="bg-white border rounded-3xl p-8">
      <div class="max-w-md mx-auto">
        <div class="mb-6">
          <label class="font-medium text-sm block mb-2">شماره فیش / شناسه پرداخت / کد ملی</label>
          <div class="flex gap-3">
            <PInputText
              v-model="searchCode"
              placeholder="۱۴۰۳۱۲۳۴۵۶۷۸۹"
              class="flex-1 !rounded-2xl !py-3"
            />
            <PButton label="جستجو" icon="pi pi-search" @click="searchPayment" :loading="loading" />
          </div>
        </div>

        <div v-if="paymentInfo" class="border rounded-2xl p-6 bg-gray-50">
          <div class="flex justify-between items-center mb-4">
            <div>
              <div class="text-sm text-gray-500">مبلغ قابل پرداخت</div>
              <div class="text-3xl font-bold text-emerald-600">{{ paymentInfo.amount }} تومان</div>
            </div>
            <div class="text-right text-xs">
              <div class="text-gray-500">وضعیت</div>
              <div class="text-emerald-600 font-medium flex items-center gap-1">
                <i class="pi pi-check-circle"></i> قابل پرداخت
              </div>
            </div>
          </div>

          <div class="text-sm space-y-1 text-gray-600 mb-6">
            <div><span class="font-medium">نوع عوارض:</span> {{ paymentInfo.type }}</div>
            <div><span class="font-medium">پلاک ثبتی:</span> {{ paymentInfo.plate }}</div>
            <div><span class="font-medium">تاریخ سررسید:</span> {{ paymentInfo.dueDate }}</div>
          </div>

          <PButton
            label="پرداخت آنلاین"
            class="w-full !rounded-2xl !py-3 !bg-emerald-600"
            @click="payNow"
          />
        </div>

        <div v-else-if="searched" class="text-center py-8 text-gray-500">
          فیشی با این مشخصات یافت نشد.
        </div>
      </div>
    </div>

    <div class="mt-8 text-xs text-gray-500 text-center">
      پرداخت‌های شما به صورت امن از طریق درگاه‌های معتبر بانکی انجام می‌شود.
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useToast } from 'primevue/usetoast'

defineOptions({
  name: 'PaymentsPage',
})

interface PaymentInfo {
  amount: string
  type: string
  plate: string
  dueDate: string
}

const toast = useToast()
const searchCode = ref('')
const loading = ref(false)
const searched = ref(false)
const paymentInfo = ref<PaymentInfo | null>(null)

const searchPayment = () => {
  if (!searchCode.value) return
  loading.value = true
  searched.value = true

  setTimeout(() => {
    loading.value = false
    if (searchCode.value.length > 5) {
      paymentInfo.value = {
        amount: '۴,۸۵۰,۰۰۰',
        type: 'عوارض نوسازی و بهسازی',
        plate: '۱۲۳۴/۵۶',
        dueDate: '۱۴۰۳/۰۴/۱۵',
      }
    } else {
      paymentInfo.value = null
    }
  }, 700)
}

const payNow = () => {
  toast.add({
    severity: 'info',
    summary: 'در حال انتقال به درگاه',
    detail: 'لطفاً صبر کنید...',
    life: 2000,
  })
  setTimeout(() => {
    toast.add({
      severity: 'success',
      summary: 'پرداخت موفق',
      detail: 'فیش شما با موفقیت پرداخت شد. کد پیگیری: PAY-984712',
      life: 6000,
    })
    paymentInfo.value = null
    searchCode.value = ''
    searched.value = false
  }, 2200)
}
</script>

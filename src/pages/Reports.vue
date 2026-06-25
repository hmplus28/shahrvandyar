<template>
  <div class="max-w-4xl mx-auto px-4 py-10">
    <div class="bg-white border rounded-3xl p-8">
      <div class="flex items-center gap-4 mb-6">
        <div
          class="w-16 h-16 bg-rose-100 text-rose-600 rounded-2xl flex items-center justify-center flex-shrink-0"
        >
          <i class="pi pi-megaphone text-4xl"></i>
        </div>
        <div>
          <div class="text-rose-600 font-bold tracking-wider text-sm">سامانه یکپارچه</div>
          <h1 class="text-4xl font-bold text-gray-800">گزارش مردمی ۱۳۷</h1>
        </div>
      </div>

      <p class="text-gray-600 mb-8">
        تخلفات ساختمانی، مشکلات شهری، درخواست‌های شهروندی و هرگونه گزارش را از طریق این فرم ثبت
        کنید. پاسخگویی سریع و پیگیری آنلاین.
      </p>

      <form @submit.prevent="submitReport" class="space-y-6">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label class="font-medium text-sm">نوع گزارش</label>
            <select
              v-model="reportForm.type"
              class="w-full mt-1 border rounded-2xl p-3 text-sm bg-white"
            >
              <option value="">انتخاب کنید...</option>
              <option value="تخلف ساختمانی">تخلف ساختمانی</option>
              <option value="مشکلات شهری">مشکلات شهری (آسفالت، روشنایی و ...)</option>
              <option value="درخواست خدمات">درخواست خدمات شهروندی</option>
              <option value="سایر">سایر موارد</option>
            </select>
          </div>
          <div>
            <label class="font-medium text-sm">منطقه / ناحیه</label>
            <PInputText
              v-model="reportForm.region"
              placeholder="مثال: منطقه ۳ - ناحیه ۲"
              class="w-full mt-1 !rounded-2xl"
            />
          </div>
        </div>

        <div>
          <label class="font-medium text-sm">آدرس دقیق یا موقعیت</label>
          <PInputText
            v-model="reportForm.address"
            placeholder="آدرس کامل یا مختصات"
            class="w-full mt-1 !rounded-2xl"
          />
        </div>

        <div>
          <label class="font-medium text-sm">توضیحات کامل گزارش</label>
          <textarea
            v-model="reportForm.description"
            rows="5"
            required
            class="w-full border rounded-3xl p-4 text-sm"
            placeholder="جزئیات مشکل یا درخواست خود را بنویسید..."
          ></textarea>
        </div>

        <div class="flex items-center gap-3">
          <PButton
            type="submit"
            label="ثبت گزارش"
            class="!rounded-2xl !px-10 !py-3 !bg-rose-600 hover:!bg-rose-700"
            :loading="loading"
          />
          <div class="text-xs text-gray-500">کد پیگیری به شماره موبایل شما ارسال می‌شود.</div>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useToast } from 'primevue/usetoast'

defineOptions({
  name: 'CitizenReportsPage',
})

const toast = useToast()
const loading = ref(false)

const reportForm = reactive({
  type: '',
  region: '',
  address: '',
  description: '',
})

const submitReport = () => {
  if (!reportForm.type || !reportForm.description) {
    toast.add({ severity: 'warn', summary: 'خطا', detail: 'نوع گزارش و توضیحات الزامی است' })
    return
  }
  loading.value = true

  setTimeout(() => {
    loading.value = false
    const trackingCode = '137-' + Math.floor(100000 + Math.random() * 900000)
    toast.add({
      severity: 'success',
      summary: 'گزارش ثبت شد',
      detail: `کد پیگیری شما: ${trackingCode} — از طریق پیامک اطلاع‌رسانی خواهد شد.`,
      life: 8000,
    })
    Object.assign(reportForm, { type: '', region: '', address: '', description: '' })
  }, 1100)
}
</script>

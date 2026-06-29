<template>
  <div
    dir="rtl"
    class="flex min-h-[calc(100vh-200px)] items-center justify-center bg-gray-50 px-4 py-10 font-vazir"
  >
    <div class="w-full max-w-md">
      <div class="mb-8 flex justify-center">
        <div class="flex items-center gap-3">
          <div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2a9d8f]">
            <span class="text-3xl font-bold text-white">ش</span>
          </div>
          <div>
            <div class="text-2xl font-bold text-[#0a2e5c]">شهروندیار</div>
            <div class="text-xs text-gray-500">خدمات هوشمند شهر</div>
          </div>
        </div>
      </div>

      <div class="overflow-hidden rounded-3xl border-0 bg-white shadow-xl">
        <div class="bg-gradient-to-l from-emerald-600 to-teal-700 px-8 py-6 text-white">
          <div class="text-xl font-bold">فراموشی رمز عبور</div>
          <div class="mt-1 text-sm text-emerald-100">رمز عبور خود را بازیابی کنید</div>
        </div>

        <div class="p-8">
          <div v-if="step === 1">
            <div class="mb-6 rounded-xl bg-blue-50 p-4 text-sm text-blue-800">
              <div class="flex items-start gap-2">
                <svg
                  class="mt-0.5 h-5 w-5 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <div>
                  شماره موبایل یا کد ملی خود را وارد کنید. کد تایید برای شما ارسال خواهد شد.
                </div>
              </div>
            </div>

            <form @submit.prevent="handleSendCode">
              <div>
                <label class="mb-1.5 block text-sm font-medium text-gray-700"
                  >شماره موبایل یا کد ملی</label
                >
                <input
                  v-model="identifier"
                  type="text"
                  placeholder="مثال: ۰۹۱۲۳۴۵۶۷۸۹ یا ۰۰۱۲۳۴۵۶۷۸"
                  class="w-full rounded-xl border px-4 py-3 text-sm transition focus:border-[#2a9d8f] focus:ring-1 focus:ring-[#2a9d8f] focus:outline-none"
                  :class="errors.identifier ? 'border-red-400' : 'border-gray-300'"
                />
                <small v-if="errors.identifier" class="mt-1 block text-xs text-red-500">{{
                  errors.identifier
                }}</small>
              </div>

              <button
                type="submit"
                class="mt-6 w-full rounded-xl bg-[#2a9d8f] py-3.5 text-base font-bold text-white transition hover:bg-[#238b7e] disabled:opacity-60"
                :disabled="loading"
              >
                {{ loading ? 'در حال ارسال...' : 'ارسال کد تایید' }}
              </button>
            </form>
          </div>

          <div v-if="step === 2">
            <div class="mb-6 rounded-xl bg-green-50 p-4 text-sm text-green-800">
              <div class="flex items-start gap-2">
                <svg
                  class="mt-0.5 h-5 w-5 flex-shrink-0"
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
                <div>
                  کد تایید به شماره <strong>{{ maskedIdentifier }}</strong> ارسال شد.
                  <div class="mt-2 text-xs">
                    <span v-if="countdown > 0">ارسال مجدد کد تا {{ countdown }} ثانیه دیگر</span>
                    <button
                      v-else
                      type="button"
                      class="text-[#2a9d8f] underline"
                      @click="handleResendCode"
                    >
                      ارسال مجدد کد
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <form @submit.prevent="handleVerifyCode">
              <div>
                <label class="mb-1.5 block text-sm font-medium text-gray-700">کد تایید</label>
                <input
                  v-model="otpCode"
                  type="text"
                  placeholder="کد ۵ رقمی"
                  maxlength="5"
                  class="w-full rounded-xl border px-4 py-3 text-center text-lg tracking-widest transition focus:border-[#2a9d8f] focus:ring-1 focus:ring-[#2a9d8f] focus:outline-none"
                  :class="errors.otpCode ? 'border-red-400' : 'border-gray-300'"
                />
                <small v-if="errors.otpCode" class="mt-1 block text-xs text-red-500">{{
                  errors.otpCode
                }}</small>
              </div>

              <button
                type="submit"
                class="mt-6 w-full rounded-xl bg-[#2a9d8f] py-3.5 text-base font-bold text-white transition hover:bg-[#238b7e] disabled:opacity-60"
                :disabled="loading"
              >
                {{ loading ? 'در حال تایید...' : 'تایید و ادامه' }}
              </button>
            </form>
          </div>

          <div v-if="step === 3">
            <div class="mb-6 rounded-xl bg-blue-50 p-4 text-sm text-blue-800">
              <div class="flex items-start gap-2">
                <svg
                  class="mt-0.5 h-5 w-5 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
                <div>رمز عبور جدید خود را وارد کنید.</div>
              </div>
            </div>

            <form @submit.prevent="handleResetPassword">
              <div class="space-y-4">
                <div>
                  <label class="mb-1.5 block text-sm font-medium text-gray-700"
                    >رمز عبور جدید</label
                  >
                  <div class="relative">
                    <input
                      v-model="newPassword"
                      :type="showNewPassword ? 'text' : 'password'"
                      placeholder="حداقل ۸ کاراکتر"
                      class="w-full rounded-xl border px-4 py-3 pl-12 text-sm transition focus:border-[#2a9d8f] focus:ring-1 focus:ring-[#2a9d8f] focus:outline-none"
                      :class="errors.newPassword ? 'border-red-400' : 'border-gray-300'"
                    />
                    <button
                      type="button"
                      class="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400 hover:text-[#2a9d8f]"
                      @click="showNewPassword = !showNewPassword"
                    >
                      <svg
                        v-if="showNewPassword"
                        class="h-5 w-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029M6.223 6.223A9.97 9.97 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M3 3l18 18"
                        />
                      </svg>
                      <svg
                        v-else
                        class="h-5 w-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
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
                    </button>
                  </div>
                  <small v-if="errors.newPassword" class="mt-1 block text-xs text-red-500">{{
                    errors.newPassword
                  }}</small>
                </div>

                <div>
                  <label class="mb-1.5 block text-sm font-medium text-gray-700"
                    >تکرار رمز عبور</label
                  >
                  <input
                    v-model="confirmNewPassword"
                    :type="showConfirmNewPassword ? 'text' : 'password'"
                    placeholder="تکرار رمز عبور"
                    class="w-full rounded-xl border px-4 py-3 text-sm transition focus:border-[#2a9d8f] focus:ring-1 focus:ring-[#2a9d8f] focus:outline-none"
                    :class="errors.confirmNewPassword ? 'border-red-400' : 'border-gray-300'"
                  />
                  <small v-if="errors.confirmNewPassword" class="mt-1 block text-xs text-red-500">{{
                    errors.confirmNewPassword
                  }}</small>
                </div>
              </div>

              <button
                type="submit"
                class="mt-6 w-full rounded-xl bg-[#2a9d8f] py-3.5 text-base font-bold text-white transition hover:bg-[#238b7e] disabled:opacity-60"
                :disabled="loading"
              >
                {{ loading ? 'در حال تغییر...' : 'تغییر رمز عبور' }}
              </button>
            </form>
          </div>

          <div class="mt-6 text-center text-sm text-gray-600">
            <router-link to="/login" class="font-semibold text-[#2a9d8f] hover:underline"
              >بازگشت به صفحه ورود</router-link
            >
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useToast } from 'primevue/usetoast'

defineOptions({
  name: 'AuthForgotPasswordPage',
})

const router = useRouter()
const toast = useToast()

const step = ref(1)
const identifier = ref('')
const otpCode = ref('')
const newPassword = ref('')
const confirmNewPassword = ref('')
const loading = ref(false)
const showNewPassword = ref(false)
const showConfirmNewPassword = ref(false)
const countdown = ref(60)

const errors = ref({
  identifier: '',
  otpCode: '',
  newPassword: '',
  confirmNewPassword: '',
})

let countdownInterval: number | null = null

const maskedIdentifier = computed(() => {
  if (!identifier.value) return ''
  if (identifier.value.length >= 10) {
    return identifier.value.substring(0, 4) + '***' + identifier.value.substring(7)
  }
  return identifier.value.substring(0, 3) + '***'
})

function startCountdown() {
  countdown.value = 60
  countdownInterval = window.setInterval(() => {
    countdown.value--
    if (countdown.value <= 0 && countdownInterval) {
      clearInterval(countdownInterval)
      countdownInterval = null
    }
  }, 1000)
}

onUnmounted(() => {
  if (countdownInterval) {
    clearInterval(countdownInterval)
  }
})

function validateStep1() {
  errors.value.identifier = ''

  if (!identifier.value) {
    errors.value.identifier = 'لطفاً شماره موبایل یا کد ملی را وارد کنید'
    return false
  }

  const isMobile = /^09\d{9}$/.test(identifier.value)
  const isNationalId = /^\d{10}$/.test(identifier.value)

  if (!isMobile && !isNationalId) {
    errors.value.identifier = 'فرمت شماره موبایل یا کد ملی نامعتبر است'
    return false
  }

  return true
}

function validateStep2() {
  errors.value.otpCode = ''

  if (!otpCode.value) {
    errors.value.otpCode = 'لطفاً کد تایید را وارد کنید'
    return false
  }

  if (!/^\d{5}$/.test(otpCode.value)) {
    errors.value.otpCode = 'کد تایید باید ۵ رقم باشد'
    return false
  }

  return true
}

function validateStep3() {
  errors.value.newPassword = ''
  errors.value.confirmNewPassword = ''

  if (!newPassword.value) {
    errors.value.newPassword = 'رمز عبور الزامی است'
    return false
  }

  if (newPassword.value.length < 8) {
    errors.value.newPassword = 'رمز عبور باید حداقل ۸ کاراکتر باشد'
    return false
  }

  if (!confirmNewPassword.value) {
    errors.value.confirmNewPassword = 'تکرار رمز عبور الزامی است'
    return false
  }

  if (newPassword.value !== confirmNewPassword.value) {
    errors.value.confirmNewPassword = 'رمزهای عبور مطابقت ندارند'
    return false
  }

  return true
}

const handleSendCode = async () => {
  if (!validateStep1()) {
    return
  }

  loading.value = true

  setTimeout(() => {
    loading.value = false
    step.value = 2
    startCountdown()
    toast.add({
      severity: 'success',
      summary: 'ارسال موفق',
      detail: 'کد تایید با موفقیت ارسال شد',
      life: 3000,
    })
  }, 1500)
}

const handleResendCode = async () => {
  loading.value = true

  setTimeout(() => {
    loading.value = false
    startCountdown()
    toast.add({
      severity: 'success',
      summary: 'ارسال مجدد',
      detail: 'کد تایید مجدداً ارسال شد',
      life: 3000,
    })
  }, 1000)
}

const handleVerifyCode = async () => {
  if (!validateStep2()) {
    return
  }

  loading.value = true

  setTimeout(() => {
    loading.value = false
    step.value = 3
    toast.add({
      severity: 'success',
      summary: 'تایید موفق',
      detail: 'کد تایید صحیح است',
      life: 2000,
    })
  }, 1000)
}

const handleResetPassword = async () => {
  if (!validateStep3()) {
    return
  }

  loading.value = true

  setTimeout(() => {
    loading.value = false
    toast.add({
      severity: 'success',
      summary: 'تغییر موفق',
      detail: 'رمز عبور شما با موفقیت تغییر یافت. اکنون می‌توانید وارد شوید.',
      life: 3000,
    })
    setTimeout(() => {
      router.push('/login')
    }, 1500)
  }, 1500)
}
</script>

<style scoped>
@import url('https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css');

.font-vazir {
  font-family: 'Vazirmatn', sans-serif;
}
</style>

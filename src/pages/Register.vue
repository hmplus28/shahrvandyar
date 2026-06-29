<template>
  <div
    dir="rtl"
    class="flex min-h-[calc(100vh-200px)] items-center justify-center bg-gray-50 px-4 py-10 font-vazir"
  >
    <div class="w-full max-w-lg">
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
          <div class="text-xl font-bold">ایجاد حساب کاربری جدید</div>
          <div class="mt-1 text-sm text-emerald-100">
            برای دسترسی به خدمات غیرحضوری ثبت نام کنید
          </div>
        </div>

        <div class="p-8">
          <form @submit.prevent="handleRegister">
            <div class="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label class="mb-1.5 block text-sm font-medium text-gray-700"
                  >نام و نام خانوادگی</label
                >
                <input
                  v-model="form.fullName"
                  type="text"
                  placeholder="مثال: علی رضایی"
                  class="w-full rounded-xl border px-4 py-3 text-sm transition focus:border-[#2a9d8f] focus:ring-1 focus:ring-[#2a9d8f] focus:outline-none"
                  :class="errors.fullName ? 'border-red-400' : 'border-gray-300'"
                />
                <small v-if="errors.fullName" class="mt-1 block text-xs text-red-500">{{
                  errors.fullName
                }}</small>
              </div>
              <div>
                <label class="mb-1.5 block text-sm font-medium text-gray-700">کد ملی</label>
                <input
                  v-model="form.nationalId"
                  type="text"
                  placeholder="۱۰ رقم بدون خط تیره"
                  maxlength="10"
                  class="w-full rounded-xl border px-4 py-3 text-sm transition focus:border-[#2a9d8f] focus:ring-1 focus:ring-[#2a9d8f] focus:outline-none"
                  :class="errors.nationalId ? 'border-red-400' : 'border-gray-300'"
                />
                <small v-if="errors.nationalId" class="mt-1 block text-xs text-red-500">{{
                  errors.nationalId
                }}</small>
              </div>
            </div>

            <div class="mt-5">
              <label class="mb-1.5 block text-sm font-medium text-gray-700">شماره موبایل</label>
              <input
                v-model="form.mobile"
                type="text"
                placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                maxlength="11"
                class="w-full rounded-xl border px-4 py-3 text-sm transition focus:border-[#2a9d8f] focus:ring-1 focus:ring-[#2a9d8f] focus:outline-none"
                :class="errors.mobile ? 'border-red-400' : 'border-gray-300'"
              />
              <small v-if="errors.mobile" class="mt-1 block text-xs text-red-500">{{
                errors.mobile
              }}</small>
            </div>

            <div class="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label class="mb-1.5 block text-sm font-medium text-gray-700">رمز عبور</label>
                <div class="relative">
                  <input
                    v-model="form.password"
                    :type="showPassword ? 'text' : 'password'"
                    placeholder="حداقل ۸ کاراکتر"
                    class="w-full rounded-xl border px-4 py-3 pl-12 text-sm transition focus:border-[#2a9d8f] focus:ring-1 focus:ring-[#2a9d8f] focus:outline-none"
                    :class="errors.password ? 'border-red-400' : 'border-gray-300'"
                  />
                  <button
                    type="button"
                    class="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400 hover:text-[#2a9d8f]"
                    @click="showPassword = !showPassword"
                  >
                    <svg
                      v-if="showPassword"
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
                <small v-if="errors.password" class="mt-1 block text-xs text-red-500">{{
                  errors.password
                }}</small>
              </div>
              <div>
                <label class="mb-1.5 block text-sm font-medium text-gray-700">تکرار رمز عبور</label>
                <input
                  v-model="form.confirmPassword"
                  :type="showConfirmPassword ? 'text' : 'password'"
                  placeholder="تکرار رمز عبور"
                  class="w-full rounded-xl border px-4 py-3 pl-12 text-sm transition focus:border-[#2a9d8f] focus:ring-1 focus:ring-[#2a9d8f] focus:outline-none"
                  :class="errors.confirmPassword ? 'border-red-400' : 'border-gray-300'"
                />
                <button
                  type="button"
                  class="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400 hover:text-[#2a9d8f]"
                  @click="showConfirmPassword = !showConfirmPassword"
                >
                  <svg
                    v-if="showConfirmPassword"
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
                  <svg v-else class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                <small v-if="errors.confirmPassword" class="mt-1 block text-xs text-red-500">{{
                  errors.confirmPassword
                }}</small>
              </div>
            </div>

            <div class="mt-6 flex items-start gap-2 text-sm">
              <input
                v-model="form.acceptTerms"
                type="checkbox"
                id="terms"
                class="mt-0.5 accent-[#2a9d8f]"
              />
              <label for="terms" class="cursor-pointer leading-tight text-gray-600">
                با ثبت نام، <a href="#" class="text-[#2a9d8f] underline">شرایط و قوانین</a> و
                <a href="#" class="text-[#2a9d8f] underline">سیاست حریم خصوصی</a> شهروندیار را
                می‌پذیرم.
              </label>
            </div>

            <button
              type="submit"
              class="mt-6 w-full rounded-xl bg-[#2a9d8f] py-3.5 text-base font-bold text-white transition hover:bg-[#238b7e] disabled:opacity-60"
              :disabled="loading || !form.acceptTerms"
            >
              {{ loading ? 'در حال ثبت نام...' : 'ثبت نام و ورود به سامانه' }}
            </button>
          </form>

          <div class="mt-6 text-center text-sm text-gray-600">
            قبلاً ثبت نام کرده‌اید؟
            <router-link to="/login" class="font-semibold text-[#2a9d8f] hover:underline"
              >وارد شوید</router-link
            >
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useToast } from 'primevue/usetoast'

defineOptions({
  name: 'AuthRegisterPage',
})

const router = useRouter()
const toast = useToast()

const form = reactive({
  fullName: '',
  nationalId: '',
  mobile: '',
  password: '',
  confirmPassword: '',
  acceptTerms: false,
})

const errors = reactive({
  fullName: '',
  nationalId: '',
  mobile: '',
  password: '',
  confirmPassword: '',
})

const loading = ref(false)
const showPassword = ref(false)
const showConfirmPassword = ref(false)

function validateForm() {
  let isValid = true

  errors.fullName = ''
  errors.nationalId = ''
  errors.mobile = ''
  errors.password = ''
  errors.confirmPassword = ''

  if (!form.fullName.trim()) {
    errors.fullName = 'نام و نام خانوادگی الزامی است'
    isValid = false
  }

  if (!form.nationalId) {
    errors.nationalId = 'کد ملی الزامی است'
    isValid = false
  } else if (!/^\d{10}$/.test(form.nationalId)) {
    errors.nationalId = 'کد ملی باید ۱۰ رقم باشد'
    isValid = false
  }

  if (!form.mobile) {
    errors.mobile = 'شماره موبایل الزامی است'
    isValid = false
  } else if (!/^09\d{9}$/.test(form.mobile)) {
    errors.mobile = 'شماره موبایل نامعتبر است'
    isValid = false
  }

  if (!form.password) {
    errors.password = 'رمز عبور الزامی است'
    isValid = false
  } else if (form.password.length < 8) {
    errors.password = 'رمز عبور باید حداقل ۸ کاراکتر باشد'
    isValid = false
  }

  if (!form.confirmPassword) {
    errors.confirmPassword = 'تکرار رمز عبور الزامی است'
    isValid = false
  } else if (form.password !== form.confirmPassword) {
    errors.confirmPassword = 'رمزهای عبور مطابقت ندارند'
    isValid = false
  }

  return isValid
}

const handleRegister = async () => {
  if (!validateForm()) {
    toast.add({
      severity: 'warn',
      summary: 'خطا',
      detail: 'لطفاً اطلاعات را به درستی وارد کنید',
      life: 3000,
    })
    return
  }

  if (!form.acceptTerms) {
    toast.add({ severity: 'warn', summary: 'توجه', detail: 'لطفاً شرایط را بپذیرید', life: 3000 })
    return
  }

  loading.value = true

  setTimeout(() => {
    loading.value = false
    toast.add({
      severity: 'success',
      summary: 'ثبت نام موفق',
      detail: 'حساب کاربری شما با موفقیت ایجاد شد. اکنون می‌توانید وارد شوید.',
      life: 3000,
    })
    router.push('/login')
  }, 1500)
}
</script>

<style scoped>
@import url('https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css');

.font-vazir {
  font-family: 'Vazirmatn', sans-serif;
}
</style>

<template>
  <div
    dir="rtl"
    class="flex min-h-[calc(100vh-200px)] items-center justify-center bg-gray-50 px-4 py-10 font-vazir"
  >
    <div class="w-full max-w-lg">
      <div class="mb-8 flex justify-center">
        <div class="flex items-center gap-3">
          <div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-700">
            <span class="text-3xl font-bold text-white">ش</span>
          </div>
          <div>
            <div class="text-2xl font-bold text-primary-800">شهروندیار</div>
            <div class="text-xs text-gray-500">خدمات هوشمند شهر</div>
          </div>
        </div>
      </div>

      <Card class="!rounded-3xl overflow-hidden border-0 shadow-xl">
        <template #header>
          <div class="bg-gradient-to-l from-emerald-600 to-teal-700 px-8 py-6 text-white">
            <div class="text-xl font-bold">ایجاد حساب کاربری جدید</div>
            <div class="mt-1 text-sm text-emerald-100">
              برای دسترسی به خدمات غیرحضوری ثبت نام کنید
            </div>
          </div>
        </template>

        <div class="p-8">
          <form @submit.prevent="handleRegister">
            <div class="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label class="mb-1.5 block text-sm font-medium text-gray-700"
                  >نام و نام خانوادگی</label
                >
                <InputText
                  v-model="form.fullName"
                  placeholder="مثال: علی رضایی"
                  class="w-full"
                  :class="{ 'p-invalid': errors.fullName }"
                />
                <small v-if="errors.fullName" class="mt-1 block text-xs text-red-500">{{
                  errors.fullName
                }}</small>
              </div>
              <div>
                <label class="mb-1.5 block text-sm font-medium text-gray-700">کد ملی</label>
                <InputText
                  v-model="form.nationalId"
                  placeholder="۱۰ رقم بدون خط تیره"
                  class="w-full"
                  maxlength="10"
                  :class="{ 'p-invalid': errors.nationalId }"
                />
                <small v-if="errors.nationalId" class="mt-1 block text-xs text-red-500">{{
                  errors.nationalId
                }}</small>
              </div>
            </div>

            <div class="mt-5">
              <label class="mb-1.5 block text-sm font-medium text-gray-700">شماره موبایل</label>
              <InputText
                v-model="form.mobile"
                placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                class="w-full"
                maxlength="11"
                :class="{ 'p-invalid': errors.mobile }"
              />
              <small v-if="errors.mobile" class="mt-1 block text-xs text-red-500">{{
                errors.mobile
              }}</small>
            </div>

            <div class="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label class="mb-1.5 block text-sm font-medium text-gray-700">رمز عبور</label>
                <Password
                  v-model="form.password"
                  placeholder="حداقل ۸ کاراکتر"
                  class="w-full"
                  input-class="w-full"
                  toggle-mask
                  :feedback="false"
                  :class="{ 'p-invalid': errors.password }"
                />
                <small v-if="errors.password" class="mt-1 block text-xs text-red-500">{{
                  errors.password
                }}</small>
              </div>
              <div>
                <label class="mb-1.5 block text-sm font-medium text-gray-700">تکرار رمز عبور</label>
                <Password
                  v-model="form.confirmPassword"
                  placeholder="تکرار رمز عبور"
                  class="w-full"
                  input-class="w-full"
                  toggle-mask
                  :feedback="false"
                  :class="{ 'p-invalid': errors.confirmPassword }"
                />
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
                class="mt-0.5 accent-emerald-600"
              />
              <label for="terms" class="cursor-pointer leading-tight text-gray-600">
                با ثبت نام، <a href="#" class="text-emerald-600 underline">شرایط و قوانین</a> و
                <a href="#" class="text-emerald-600 underline">سیاست حریم خصوصی</a> شهروندیار را
                می‌پذیرم.
              </label>
            </div>

            <Button
              type="submit"
              label="ثبت نام و ورود به سامانه"
              class="mt-6 w-full !py-3.5 !text-base"
              :loading="loading"
              :disabled="!form.acceptTerms"
            />
          </form>

          <div class="mt-6 text-center text-sm text-gray-600">
            قبلاً ثبت نام کرده‌اید؟
            <router-link to="/login" class="font-semibold text-emerald-600 hover:text-emerald-700"
              >وارد شوید</router-link
            >
          </div>
        </div>
      </Card>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useToast } from 'primevue/usetoast'
import Card from 'primevue/card'
import InputText from 'primevue/inputtext'
import Password from 'primevue/password'
import Button from 'primevue/button'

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

:deep(.p-inputtext.p-invalid) {
  border-color: #ef4444;
}

:deep(.p-password.p-invalid .p-inputtext) {
  border-color: #ef4444;
}
</style>

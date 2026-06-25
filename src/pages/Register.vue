<template>
  <div class="min-h-[calc(100vh-200px)] flex items-center justify-center py-10 px-4 bg-gray-50">
    <div class="w-full max-w-lg">
      <div class="flex justify-center mb-8">
        <div class="flex items-center gap-3">
          <div class="w-12 h-12 bg-primary-700 rounded-2xl flex items-center justify-center">
            <span class="text-white text-3xl font-bold">ش</span>
          </div>
          <div>
            <div class="text-2xl font-bold text-primary-800">شهروندیار</div>
            <div class="text-xs text-gray-500">خدمات هوشمند شهر</div>
          </div>
        </div>
      </div>

      <PCard class="shadow-xl border-0 !rounded-3xl overflow-hidden">
        <template #header>
          <div class="bg-gradient-to-l from-emerald-600 to-teal-700 px-8 py-6 text-white">
            <div class="text-xl font-bold">ایجاد حساب کاربری جدید</div>
            <div class="text-emerald-100 text-sm mt-1">
              برای دسترسی به خدمات غیرحضوری ثبت نام کنید
            </div>
          </div>
        </template>

        <div class="p-8">
          <form @submit.prevent="handleRegister">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1.5"
                  >نام و نام خانوادگی</label
                >
                <PInputText
                  v-model="form.fullName"
                  placeholder="مثال: علی رضایی"
                  class="w-full !rounded-2xl"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1.5">کد ملی</label>
                <PInputText
                  v-model="form.nationalId"
                  placeholder="۱۰ رقم بدون خط تیره"
                  class="w-full !rounded-2xl"
                  maxlength="10"
                />
              </div>
            </div>

            <div class="mt-5">
              <label class="block text-sm font-medium text-gray-700 mb-1.5">شماره موبایل</label>
              <PInputText
                v-model="form.mobile"
                placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                class="w-full !rounded-2xl"
              />
            </div>

            <div class="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1.5">رمز عبور</label>
                <PPassword
                  v-model="form.password"
                  placeholder="حداقل ۸ کاراکتر"
                  class="w-full"
                  input-class="!rounded-2xl"
                  toggle-mask
                  :feedback="false"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1.5">تکرار رمز عبور</label>
                <PPassword
                  v-model="form.confirmPassword"
                  placeholder="تکرار رمز عبور"
                  class="w-full"
                  input-class="!rounded-2xl"
                  toggle-mask
                  :feedback="false"
                />
              </div>
            </div>

            <div class="mt-6 flex items-start gap-2 text-sm">
              <input
                type="checkbox"
                v-model="form.acceptTerms"
                id="terms"
                class="accent-emerald-600 mt-0.5"
              />
              <label for="terms" class="text-gray-600 leading-tight cursor-pointer">
                با ثبت نام، <a href="#" class="text-emerald-600 underline">شرایط و قوانین</a> و
                <a href="#" class="text-emerald-600 underline">سیاست حریم خصوصی</a> شهروندیار را
                می‌پذیرم.
              </label>
            </div>

            <PButton
              type="submit"
              label="ثبت نام و ورود به سامانه"
              class="w-full mt-6 !rounded-2xl !py-3.5 !bg-emerald-600 hover:!bg-emerald-700 !text-base"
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
      </PCard>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'

defineOptions({
  name: 'AuthRegisterPage',
})
import { useRouter } from 'vue-router'
import { useToast } from 'primevue/usetoast'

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

const loading = ref(false)

const handleRegister = async () => {
  if (!form.fullName || !form.nationalId || !form.mobile || !form.password) {
    toast.add({
      severity: 'warn',
      summary: 'خطا',
      detail: 'لطفاً تمام فیلدها را پر کنید',
      life: 3000,
    })
    return
  }
  if (form.password !== form.confirmPassword) {
    toast.add({
      severity: 'error',
      summary: 'خطا',
      detail: 'رمزهای عبور مطابقت ندارند',
      life: 3000,
    })
    return
  }
  if (!form.acceptTerms) {
    toast.add({ severity: 'warn', summary: 'توجه', detail: 'لطفاً شرایط را بپذیرید', life: 3000 })
    return
  }

  loading.value = true

  // Simulate API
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

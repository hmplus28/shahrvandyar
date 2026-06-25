<template>
  <div class="min-h-[calc(100vh-200px)] flex items-center justify-center py-12 px-4 bg-gray-50">
    <div class="w-full max-w-md">
      <!-- Logo -->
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
          <div class="bg-gradient-to-l from-primary-700 to-primary-800 px-8 py-6 text-white">
            <div class="text-xl font-bold">ورود به سامانه</div>
            <div class="text-primary-200 text-sm mt-1">با شماره موبایل یا کد ملی وارد شوید</div>
          </div>
        </template>

        <div class="p-8">
          <form @submit.prevent="handleLogin">
            <div class="space-y-5">
              <!-- National ID / Mobile -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1.5"
                  >کد ملی یا شماره موبایل</label
                >
                <PInputText
                  v-model="form.identifier"
                  placeholder="مثال: ۰۰۱۲۳۴۵۶۷۸ یا ۰۹۱۲۳۴۵۶۷۸۹"
                  class="w-full !rounded-2xl !py-3"
                  :class="{ 'p-invalid': errors.identifier }"
                />
                <small v-if="errors.identifier" class="text-red-500 text-xs mt-1">{{
                  errors.identifier
                }}</small>
              </div>

              <!-- Password -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1.5">رمز عبور</label>
                <PPassword
                  v-model="form.password"
                  placeholder="رمز عبور خود را وارد کنید"
                  class="w-full"
                  input-class="!rounded-2xl !py-3"
                  toggle-mask
                  :feedback="false"
                  :class="{ 'p-invalid': errors.password }"
                />
                <small v-if="errors.password" class="text-red-500 text-xs mt-1">{{
                  errors.password
                }}</small>
              </div>

              <!-- Remember + Forgot -->
              <div class="flex items-center justify-between text-sm">
                <div class="flex items-center gap-2">
                  <input
                    type="checkbox"
                    v-model="form.remember"
                    id="remember"
                    class="accent-primary-600"
                  />
                  <label for="remember" class="text-gray-600 cursor-pointer"
                    >مرا به خاطر بسپار</label
                  >
                </div>
                <a href="#" class="text-primary-600 hover:underline">فراموشی رمز عبور؟</a>
              </div>

              <PButton
                type="submit"
                label="ورود به سامانه"
                class="w-full !rounded-2xl !py-3.5 !text-base !bg-primary-700 hover:!bg-primary-800 mt-2"
                :loading="loading"
              />
            </div>
          </form>

          <div class="mt-6 text-center text-sm">
            حساب کاربری ندارید؟
            <router-link
              to="/register"
              class="font-semibold text-primary-600 hover:text-primary-700"
              >ثبت نام کنید</router-link
            >
          </div>
        </div>
      </PCard>

      <div class="text-center mt-6 text-xs text-gray-500">
        با ورود به سامانه، شما <a href="#" class="underline">شرایط استفاده</a> و
        <a href="#" class="underline">حریم خصوصی</a> را می‌پذیرید.
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'

defineOptions({
  name: 'AuthLoginPage',
})
import { useRouter } from 'vue-router'
import { useToast } from 'primevue/usetoast'

const router = useRouter()
const toast = useToast()

const form = reactive({
  identifier: '',
  password: '',
  remember: true,
})

const errors = reactive({
  identifier: '',
  password: '',
})

const loading = ref(false)

const handleLogin = async () => {
  // Simple validation
  errors.identifier = ''
  errors.password = ''

  if (!form.identifier) {
    errors.identifier = 'لطفاً کد ملی یا شماره موبایل را وارد کنید'
    return
  }
  if (!form.password || form.password.length < 6) {
    errors.password = 'رمز عبور باید حداقل ۶ کاراکتر باشد'
    return
  }

  loading.value = true

  // Simulate API call (replace with real useRequest / axios)
  setTimeout(() => {
    loading.value = false

    // Fake success
    localStorage.setItem('token', 'fake-jwt-token-' + Date.now())
    localStorage.setItem(
      'user',
      JSON.stringify({ name: 'کاربر شهروندیار', mobile: form.identifier }),
    )

    toast.add({
      severity: 'success',
      summary: 'ورود موفق',
      detail: 'خوش آمدید! در حال انتقال به داشبورد...',
      life: 2000,
    })

    setTimeout(() => {
      router.push('/')
    }, 800)
  }, 1200)
}
</script>

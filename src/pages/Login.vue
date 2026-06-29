<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useToast } from 'primevue/usetoast'

defineOptions({
  name: 'AuthLoginPage',
})

const router = useRouter()
const route = useRoute()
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
const showPassword = ref(false)

const handleLogin = async () => {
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

  setTimeout(() => {
    loading.value = false

    localStorage.setItem('token', `fake-jwt-token-${Date.now()}`)
    localStorage.setItem(
      'user',
      JSON.stringify({ name: 'کاربر شهروندیار', mobile: form.identifier }),
    )

    toast.add({
      severity: 'success',
      summary: 'ورود موفق',
      detail: 'خوش آمدید! در حال انتقال...',
      life: 2000,
    })

    const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/'
    setTimeout(() => {
      router.push(redirect)
    }, 600)
  }, 1000)
}
</script>

<template>
  <div class="flex min-h-[calc(100vh-180px)] items-center justify-center bg-[#f0f4f8] px-4 py-12">
    <div class="w-full max-w-md">
      <div class="mb-8 text-center">
        <h1 class="text-3xl font-bold text-[#2a9d8f]" style="font-size: 2rem">شهروندیار</h1>
        <p class="mt-1 text-sm text-gray-500">خدمتگزار هوشمند شهر</p>
      </div>

      <div class="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-lg">
        <div class="bg-[#0a2e5c] px-8 py-6 text-white">
          <h2 class="text-xl font-bold">ورود به سامانه</h2>
          <p class="mt-1 text-sm text-white/70">با شماره موبایل یا کد ملی وارد شوید</p>
        </div>

        <form class="space-y-5 p-8" @submit.prevent="handleLogin">
          <div>
            <label class="mb-1.5 block text-sm font-medium text-gray-700">
              کد ملی یا شماره موبایل
            </label>
            <input
              v-model="form.identifier"
              type="text"
              placeholder="مثال: ۰۰۱۲۳۴۵۶۷۸ یا ۰۹۱۲۳۴۵۶۷۸۹"
              class="search-input w-full rounded-xl border px-4 py-3 text-sm transition focus:border-[#2a9d8f] focus:ring-1 focus:ring-[#2a9d8f] focus:outline-none"
              :class="errors.identifier ? 'border-red-400' : 'border-gray-300'"
            />
            <p v-if="errors.identifier" class="mt-1 text-xs text-red-500">
              {{ errors.identifier }}
            </p>
          </div>

          <div>
            <label class="mb-1.5 block text-sm font-medium text-gray-700">رمز عبور</label>
            <div class="relative">
              <input
                v-model="form.password"
                :type="showPassword ? 'text' : 'password'"
                placeholder="رمز عبور خود را وارد کنید"
                class="search-input w-full rounded-xl border px-4 py-3 pl-12 text-sm transition focus:border-[#2a9d8f] focus:ring-1 focus:ring-[#2a9d8f] focus:outline-none"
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
            </div>
            <p v-if="errors.password" class="mt-1 text-xs text-red-500">{{ errors.password }}</p>
          </div>

          <div class="flex items-center justify-between text-sm">
            <label class="flex cursor-pointer items-center gap-2 text-gray-600">
              <input v-model="form.remember" type="checkbox" class="accent-[#2a9d8f]" />
              مرا به خاطر بسپار
            </label>
            <router-link to="/forgot-password" class="text-[#2a9d8f] transition hover:underline"
              >فراموشی رمز عبور؟</router-link
            >
          </div>

          <button
            type="submit"
            class="mt-2 w-full rounded-xl bg-[#2a9d8f] py-3.5 text-base font-bold text-white transition hover:bg-[#238b7e] disabled:opacity-60"
            :disabled="loading"
          >
            {{ loading ? 'در حال ورود...' : 'ورود به سامانه' }}
          </button>
        </form>

        <div class="border-t border-gray-100 px-8 py-5 text-center text-sm text-gray-600">
          حساب کاربری ندارید؟
          <router-link to="/register" class="font-semibold text-[#2a9d8f] hover:underline">
            ثبت نام کنید
          </router-link>
        </div>
      </div>

      <p class="mt-6 text-center text-xs text-gray-500">
        با ورود به سامانه، شما
        <a href="#" class="underline">شرایط استفاده</a>
        و
        <a href="#" class="underline">حریم خصوصی</a>
        را می‌پذیرید.
      </p>
    </div>
  </div>
</template>

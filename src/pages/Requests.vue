<template>
  <div class="max-w-7xl mx-auto px-4 py-10">
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-800">ثبت درخواست‌های شهرسازی</h1>
      <p class="text-gray-500 mt-1">فرآیندهای ساخت و ساز را به صورت غیرحضوری انجام دهید</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div
        v-for="(cat, idx) in requestCategories"
        :key="idx"
        class="bg-white border rounded-3xl p-6 hover:shadow-lg transition"
      >
        <div class="flex items-center gap-4 mb-4">
          <div
            :class="cat.color"
            class="w-14 h-14 rounded-2xl flex items-center justify-center text-white"
          >
            <i :class="cat.icon" class="text-3xl"></i>
          </div>
          <div>
            <div class="font-bold text-xl">{{ cat.title }}</div>
            <div class="text-sm text-gray-500">{{ cat.count }} درخواست فعال</div>
          </div>
        </div>
        <ul class="text-sm space-y-2 mb-6 text-gray-600">
          <li v-for="item in cat.items" :key="item" class="flex gap-2">
            <i class="pi pi-angle-left mt-1 text-primary-500"></i> {{ item }}
          </li>
        </ul>
        <PButton
          :label="`ثبت ${cat.title}`"
          class="w-full !rounded-2xl"
          :class="cat.btnClass"
          @click="showRequestDialog(cat)"
        />
      </div>
    </div>

    <!-- Request Dialog -->
    <PDialog
      v-model:visible="dialogVisible"
      :header="selectedCategory?.title"
      :modal="true"
      class="w-full max-w-lg"
    >
      <div class="space-y-4 py-2">
        <div>
          <label class="text-sm font-medium">نوع درخواست</label>
          <PInputText v-model="requestForm.type" class="w-full mt-1 !rounded-xl" />
        </div>
        <div>
          <label class="text-sm font-medium">توضیحات</label>
          <textarea
            v-model="requestForm.description"
            rows="4"
            class="w-full border rounded-2xl p-3 text-sm"
            placeholder="توضیحات درخواست خود را بنویسید..."
          ></textarea>
        </div>
        <div>
          <label class="text-sm font-medium">شماره پلاک ثبتی (اختیاری)</label>
          <PInputText v-model="requestForm.plate" class="w-full mt-1 !rounded-xl" />
        </div>
      </div>
      <template #footer>
        <div class="flex justify-end gap-3">
          <PButton label="انصراف" outlined @click="dialogVisible = false" />
          <PButton label="ثبت درخواست" @click="submitRequest" :loading="submitting" />
        </div>
      </template>
    </PDialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

defineOptions({
  name: 'CityRequestsPage',
})

interface RequestCategory {
  title: string
  icon: string
  color: string
  btnClass: string
  count: number
  items: string[]
}
import { useToast } from 'primevue/usetoast'

const toast = useToast()

const requestCategories = ref([
  {
    title: 'پیش از ساخت',
    icon: 'pi pi-file-edit',
    color: 'bg-teal-600',
    btnClass: '!bg-teal-600 hover:!bg-teal-700',
    count: 124,
    items: ['صدور پروانه ساخت', 'توسعه بنا', 'اضافه اشکوب', 'مجوز کسب و پیشه'],
  },
  {
    title: 'در حال ساخت',
    icon: 'pi pi-wrench',
    color: 'bg-amber-600',
    btnClass: '!bg-amber-600 hover:!bg-amber-700',
    count: 87,
    items: ['تمدید پروانه', 'اصلاح پروانه', 'عدم خلاف', 'تجدید پروانه'],
  },
  {
    title: 'پس از ساخت',
    icon: 'pi pi-home',
    color: 'bg-sky-600',
    btnClass: '!bg-sky-600 hover:!bg-sky-700',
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

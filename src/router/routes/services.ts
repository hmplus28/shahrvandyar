import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/requests',
    name: 'requests',
    component: () => import('@/pages/Requests.vue'),
    meta: {
      title: 'ثبت درخواست‌های شهرسازی',
    },
  },
]

export default routes

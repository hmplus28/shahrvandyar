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
  {
    path: '/payments',
    name: 'payments',
    component: () => import('@/pages/Payments.vue'),
    meta: {
      title: 'پرداخت عوارض',
    },
  },
  {
    path: '/reports',
    name: 'reports',
    component: () => import('@/pages/Reports.vue'),
    meta: {
      title: 'گزارش مردمی ۱۳۷',
    },
  },
]

export default routes

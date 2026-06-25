import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/pages/Index.vue'),
    meta: {
      title: 'شهروندیار | خدمات هوشمند شهر',
    },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/pages/errors/PageNotFound.vue'),
    meta: {
      title: 'صفحه یافت نشد',
    },
  },
]

export default routes

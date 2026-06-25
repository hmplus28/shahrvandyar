import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'index',
    component: () => import('@/pages/Index.vue'),
    meta: {
      title: 'خانه',
      layout: 'DefaultLayout',
    },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/pages/errors/PageNotFound.vue'),
    meta: {
      title: 'صفحه یافت نشد',
      layout: 'DefaultLayout',
    },
  },
]

export default routes

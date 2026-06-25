import type { RouteLocationNormalized } from 'vue-router'

export function auth(to: RouteLocationNormalized) {
  if (to.meta.requiresAuth) {
    const token = localStorage.getItem('token')
    if (!token) {
      return { name: 'login', query: { redirect: to.fullPath } }
    }
  }

  return null
}

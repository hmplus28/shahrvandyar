import type { RouteLocationNormalized } from 'vue-router'

export function auth(to: RouteLocationNormalized) {
  if (to.meta.requiresAuth) {
    return null
  }

  return null
}

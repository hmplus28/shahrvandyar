import type { RouteLocationNormalized, RouteLocationNormalizedLoaded } from 'vue-router'
import { createRouter, createWebHistory } from 'vue-router'

import middleware from './middleware/register'
import routes from './routes'

type MiddlewareFn = (
  to: RouteLocationNormalized,
  from: RouteLocationNormalizedLoaded,
  result: object | null,
) => unknown

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

function runMiddlewareChain(
  middlewares: MiddlewareFn[],
  to: RouteLocationNormalized,
  from: RouteLocationNormalizedLoaded,
) {
  let result: object | null = null

  for (const fn of middlewares) {
    const output = fn(to, from, result)
    if (output !== null && output !== undefined) {
      result = output as object
    }
  }

  return result
}

router.beforeEach((to, from, next) => {
  const result = runMiddlewareChain(middleware.beforeEach, to, from)

  if (result && 'redirect' in result) {
    const redirect = (result as { redirect: string }).redirect
    next({ path: redirect })
    return
  }

  next()
})

router.beforeResolve((to, from, next) => {
  runMiddlewareChain(middleware.beforeResolve, to, from)
  next()
})

router.afterEach((to, from) => {
  runMiddlewareChain(middleware.afterEach, to, from)

  const title = to.meta.title as string | undefined
  if (title) {
    document.title = `${title} | ${import.meta.env.VITE_APP_NAME ?? 'شهروند یار'}`
  }
})

export default router

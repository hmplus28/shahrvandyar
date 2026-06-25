import type {
  RouteLocationNormalized,
  RouteLocationNormalizedLoaded,
  RouteLocationRaw,
} from 'vue-router'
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
  scrollBehavior(_to, _from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }

    return { top: 0 }
  },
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

  if (result && typeof result === 'object') {
    if ('redirect' in result) {
      next({ path: (result as { redirect: string }).redirect })
      return
    }

    if ('name' in result || 'path' in result) {
      next(result as RouteLocationRaw)
      return
    }
  }

  next()
})

router.beforeResolve((to, from, next) => {
  runMiddlewareChain(middleware.beforeResolve, to, from)
  next()
})

router.afterEach((to, from) => {
  runMiddlewareChain(middleware.afterEach, to, from)

  document.title = (to.meta.title as string) || 'شهروندیار | خدمات هوشمند شهر'
})

export default router

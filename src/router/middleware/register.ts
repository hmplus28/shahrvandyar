import type { RouteLocationNormalized, RouteLocationNormalizedLoaded } from 'vue-router'

import { auth } from './index'

export default {
  beforeEach: [(to: RouteLocationNormalized) => auth(to)],
  beforeResolve: [] as Array<
    (
      to: RouteLocationNormalized,
      from: RouteLocationNormalizedLoaded,
      result: object | null,
    ) => unknown
  >,
  afterEach: [] as Array<
    (
      to: RouteLocationNormalized,
      from: RouteLocationNormalizedLoaded,
      result: object | null,
    ) => unknown
  >,
}

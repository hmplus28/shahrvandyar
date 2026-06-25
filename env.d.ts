/// <reference types="vite/client" />

import type { AppRouteMeta } from '@/router/types'

interface ImportMetaEnv {
  readonly VITE_APP_NAME: string
  readonly VITE_API_BASE_URL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

declare module 'vue-router' {
  interface RouteMeta extends AppRouteMeta {}
}

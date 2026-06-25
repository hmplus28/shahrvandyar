import { ref } from 'vue'

import { client, configureClient, type RequestOptions } from '@/plugins/client'

export interface UseRequestOptions<T> extends RequestOptions {
  immediate?: boolean
  onSuccess?: (data: T) => void
  onError?: (error: unknown) => void
}

export function setupRequest(config?: { getAuthToken?: () => string | null; baseUrl?: string }) {
  configureClient({
    baseUrl: config?.baseUrl,
    getAuthToken: config?.getAuthToken,
  })
}

export function useRequest<T = unknown>(path: string, options: UseRequestOptions<T> = {}) {
  const data = ref<T | null>(null)
  const error = ref<unknown>(null)
  const loading = ref(false)

  async function execute(overrideOptions: RequestOptions = {}) {
    loading.value = true
    error.value = null

    try {
      const response = await client<T>(path, { ...options, ...overrideOptions })
      data.value = response
      options.onSuccess?.(response)
      return response
    } catch (err) {
      error.value = err
      options.onError?.(err)
      throw err
    } finally {
      loading.value = false
    }
  }

  if (options.immediate) {
    void execute()
  }

  return {
    data,
    error,
    loading,
    execute,
  }
}

export interface RequestOptions extends RequestInit {
  params?: Record<string, string | number | boolean | undefined | null>
}

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public data?: unknown,
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

let baseUrl = import.meta.env.VITE_API_BASE_URL ?? ''
let getAuthToken: (() => string | null) | null = null

export function configureClient(options: { baseUrl?: string; getAuthToken?: () => string | null }) {
  if (options.baseUrl !== undefined) {
    baseUrl = options.baseUrl
  }

  if (options.getAuthToken) {
    getAuthToken = options.getAuthToken
  }
}

function buildUrl(path: string, params?: RequestOptions['params']) {
  const url = new URL(path.startsWith('http') ? path : `${baseUrl}${path}`)

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        url.searchParams.set(key, String(value))
      }
    })
  }

  return url.toString()
}

export async function client<T = unknown>(path: string, options: RequestOptions = {}): Promise<T> {
  const { params, headers, ...rest } = options
  const token = getAuthToken?.()

  const response = await fetch(buildUrl(path, params), {
    ...rest,
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
  })

  const isJson = response.headers.get('content-type')?.includes('application/json')
  const data = isJson ? await response.json() : await response.text()

  if (!response.ok) {
    throw new ApiError('Request failed', response.status, data)
  }

  return data as T
}

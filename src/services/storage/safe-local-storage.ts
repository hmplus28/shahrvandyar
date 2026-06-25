export const safeLocalStorage = {
  get<T = string>(key: string, fallback: T | null = null): T | null {
    try {
      const value = localStorage.getItem(key)
      if (value === null) {
        return fallback
      }

      try {
        return JSON.parse(value) as T
      } catch {
        return value as T
      }
    } catch {
      return fallback
    }
  },

  set(key: string, value: unknown) {
    try {
      const serialized = typeof value === 'string' ? value : JSON.stringify(value)
      localStorage.setItem(key, serialized)
    } catch {
      return
    }
  },

  remove(key: string) {
    try {
      localStorage.removeItem(key)
    } catch {
      return
    }
  },
}

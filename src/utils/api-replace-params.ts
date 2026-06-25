export function apiReplaceParams(path: string, params: Record<string, string | number>) {
  return Object.entries(params).reduce((result, [key, value]) => {
    return result.replace(`:${key}`, String(value))
  }, path)
}

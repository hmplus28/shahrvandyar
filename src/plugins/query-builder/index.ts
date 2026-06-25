export interface QueryFilter {
  field: string
  operator?: string
  value: string | number | boolean
}

export interface QueryBuilderOptions {
  filters?: QueryFilter[]
  sort?: string
  page?: number
  perPage?: number
  search?: string
}

export function buildQueryParams(options: QueryBuilderOptions = {}) {
  const params: Record<string, string | number> = {}

  options.filters?.forEach((filter) => {
    params[`filter[${filter.field}]`] = String(filter.value)
    if (filter.operator) {
      params[`filter[${filter.field}][operator]`] = filter.operator
    }
  })

  if (options.sort) {
    params.sort = options.sort
  }

  if (options.page) {
    params.page = options.page
  }

  if (options.perPage) {
    params['per_page'] = options.perPage
  }

  if (options.search) {
    params.search = options.search
  }

  return params
}

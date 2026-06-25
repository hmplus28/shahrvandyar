import { client } from '@/plugins/client'

import { exampleListSchema, exampleSchema, type Example } from './types'

export async function getExamples() {
  const data = await client<Example[]>('/examples')
  return exampleListSchema.parse(data)
}

export async function getExample(id: number) {
  const data = await client<Example>(`/examples/${id}`)
  return exampleSchema.parse(data)
}

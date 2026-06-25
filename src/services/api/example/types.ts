import { z } from 'zod'

export const exampleSchema = z.object({
  id: z.number(),
  title: z.string(),
  status: z.enum(['active', 'inactive']),
})

export type Example = z.infer<typeof exampleSchema>

export const exampleListSchema = z.array(exampleSchema)

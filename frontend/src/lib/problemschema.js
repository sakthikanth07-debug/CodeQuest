import { z } from 'zod'

const problemSchema = z.object({
  title: z.string()
    .trim()
    .min(1, 'Problem title is required')
    .min(3, 'Title must contain at least 3 characters'),

  topic: z.string()
    .trim()
    .min(1, 'Topic is required'),

  description: z.string()
    .trim()
    .min(1, 'Description is required')
    .min(10, 'Description must contain at least 10 characters'),

  difficulty: z.enum(['Easy', 'Medium', 'Hard'], {
    error: 'Please select a difficulty'
  })
})

export default problemSchema
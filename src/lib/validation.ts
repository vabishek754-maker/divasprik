import { z } from 'zod'
import { serviceOptions } from '../data/services'

export const budgetOptions = [
  'Under ₹5 lakh / $6k',
  '₹5–15 lakh / $6k–18k',
  '₹15–40 lakh / $18k–50k',
  'Above ₹40 lakh / $50k',
  'Not sure yet',
] as const

export const contactSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name').max(100, 'Name is too long'),
  email: z.string().trim().min(1, 'Please enter your business email').email('Enter a valid email address'),
  company: z.string().trim().min(2, 'Please enter your company name').max(120),
  phone: z
    .string()
    .trim()
    .max(20)
    .refine((v) => v === '' || /^\+?[0-9\s\-()]{7,20}$/.test(v), 'Enter a valid phone number')
    .optional()
    .or(z.literal('')),
  country: z.string().trim().min(2, 'Please enter your country').max(60),
  service: z.enum(serviceOptions, { message: 'Please choose a service' }),
  budget: z.union([z.enum(budgetOptions), z.literal('')]).optional(),
  details: z
    .string()
    .trim()
    .min(20, 'Please share a little more detail (at least 20 characters)')
    .max(4000, 'Please keep this under 4000 characters'),
  /** Honeypot. It must stay empty. */
  website: z.string().max(0).optional(),
})

export type ContactFormValues = z.infer<typeof contactSchema>

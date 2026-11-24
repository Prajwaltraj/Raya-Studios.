import { z } from 'zod'

export const contactFormSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100, 'Name must be under 100 characters'),
  email: z.string().trim().email('Please enter a valid email address'),
  services: z.array(z.string()).min(1, 'Please select at least one service'),
  currency: z.enum(['INR', 'USD']).default('INR'),
  budgetRange: z.string().min(1, 'Please select an estimated budget range'),
  addOns: z.array(z.string()).optional().default([]),
  timeline: z.string().min(1, 'Please select a timeline preference'),
  brief: z.string().trim().min(10, 'Please share at least a short 10-character brief of your project goals').max(3000, 'Brief cannot exceed 3000 characters'),
  clerkUserId: z.string().optional(),
  // Honeypot field for bot detection
  website_url: z.string().optional(),
})

export type ContactFormData = z.infer<typeof contactFormSchema>

export const analyticsTrackSchema = z.object({
  path: z.string().min(1),
  referrer: z.string().optional().nullable(),
  device: z.enum(['Desktop', 'Mobile']).default('Desktop'),
  isNoticed: z.boolean().default(false),
  clerkUserId: z.string().optional().nullable(),
  userAgent: z.string().optional().nullable(),
})

export type AnalyticsTrackData = z.infer<typeof analyticsTrackSchema>

export const leadStatusSchema = z.object({
  status: z.enum(['New', 'Contacted', 'In Discovery', 'Closed']),
})

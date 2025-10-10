/**
 * Qubit Solutions - Standardized Validators
 * Used across all 11 websites
 */

import z from 'zod'

export const validators = {
  // Malaysian email validation
  email: z
    .string()
    .email('Invalid email format')
    .min(5, 'Email is too short')
    .max(100, 'Email is too long'),

  // Malaysian phone number (+60 or 01x)
  phone: z
    .string()
    .regex(
      /^(\+?6?01)[0-46-9]-?\d{7,8}$/,
      'Invalid Malaysian phone number. Use format: 012-345 6789 or +60 12-345 6789',
    ),

  // Qubit password policy
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number')
    .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character'),

  // Malaysian IC number (123456-12-1234)
  icNumber: z
    .string()
    .regex(/^\d{6}-\d{2}-\d{4}$/, 'Invalid IC number. Use format: 123456-12-1234'),

  // Required field
  required: z.string().min(1, 'This field is required'),

  // URL validation
  url: z.string().url('Invalid URL format'),

  // Postal code (Malaysian format)
  postalCode: z.string().regex(/^\d{5}$/, 'Invalid postal code. Use 5 digits (e.g., 11900)'),
}

// Helper function to validate data
export function validate<T>(
  schema: z.ZodType<T>,
  data: unknown,
): {
  success: boolean
  data?: T
  errors?: Record<string, string>
} {
  const result = schema.safeParse(data)

  if (result.success) {
    return { success: true, data: result.data }
  }

  const errors: Record<string, string> = {}
  result.error.issues.forEach((err) => {
    const path = err.path.join('.')
    errors[path] = err.message
  })

  return { success: false, errors }
}

/**
 * Qubit Solutions - Standardized Types
 */

export type Severity =
  | 'primary'
  | 'secondary'
  | 'success'
  | 'info'
  | 'warning'
  | 'danger'
  | 'help'
  | 'contrast'

export type Size = 'small' | 'large'

export type ButtonVariant = 'solid' | 'outlined' | 'text'

export interface QubitConfig {
  brandName: string
  apiBaseUrl?: string
  dateFormat?: string
  currencySymbol?: string
}

export interface ValidationError {
  field: string
  message: string
}

export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  errors?: ValidationError[]
}

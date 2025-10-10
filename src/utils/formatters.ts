import { format, parseISO } from 'date-fns'

/**
 * Qubit Solutions - Standardized Formatters
 * Used across all 11 websites
 */

export const formatters = {
  // Standardized date format: DD/MM/YYYY
  date: (date: string | Date): string => {
    try {
      const dateObj = typeof date === 'string' ? parseISO(date) : date
      return format(dateObj, 'dd/MM/yyyy')
    } catch {
      return 'Invalid Date'
    }
  },

  // Standardized datetime format: DD/MM/YYYY HH:mm
  datetime: (date: string | Date): string => {
    try {
      const dateObj = typeof date === 'string' ? parseISO(date) : date
      return format(dateObj, 'dd/MM/yyyy HH:mm')
    } catch {
      return 'Invalid Date'
    }
  },

  // Standardized currency format: RM 1,234.56
  currency: (amount: number, currency: string = 'RM'): string => {
    return `${currency} ${amount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`
  },

  // Standardized phone number format: +60 12-345 6789
  phone: (phone: string): string => {
    const cleaned = phone.replace(/\D/g, '')
    if (cleaned.startsWith('60')) {
      return `+${cleaned.slice(0, 2)} ${cleaned.slice(2, 4)}-${cleaned.slice(4, 7)} ${cleaned.slice(7)}`
    }
    return phone
  },

  // Standardized percentage: 12.34%
  percentage: (value: number, decimals: number = 2): string => {
    return `${value.toFixed(decimals)}%`
  },

  // Truncate text with ellipsis
  truncate: (text: string, length: number = 50): string => {
    if (text.length <= length) return text
    return text.slice(0, length) + '...'
  },
}

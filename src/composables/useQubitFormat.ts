import { formatters } from '../utils/formatters'

export function useQubitFormat() {
  return {
    formatDate: formatters.date,
    formatDatetime: formatters.datetime,
    formatCurrency: formatters.currency,
    formatPhone: formatters.phone,
    formatPercentage: formatters.percentage,
    truncate: formatters.truncate,
  }
}

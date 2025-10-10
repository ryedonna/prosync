import { ref, computed } from 'vue'
import { validators, validate } from '../utils/validators'
import type { z } from 'zod'

export function useQubitValidation<T>(schema: z.ZodType<T>) {
  const errors = ref<Record<string, string>>({})
  const isValid = computed(() => Object.keys(errors.value).length === 0)

  const validateField = (field: string, value: unknown) => {
    try {
      // Validate single field
      const fieldSchema = (schema as any).shape[field]
      if (fieldSchema) {
        fieldSchema.parse(value)
        delete errors.value[field]
      }
    } catch (err: any) {
      errors.value[field] = err.errors[0]?.message || 'Invalid value'
    }
  }

  const validateAll = (data: unknown) => {
    const result = validate(schema, data)
    if (result.success) {
      errors.value = {}
      return true
    }
    errors.value = result.errors || {}
    return false
  }

  const clearErrors = () => {
    errors.value = {}
  }

  const clearError = (field: string) => {
    delete errors.value[field]
  }

  return {
    errors,
    isValid,
    validateField,
    validateAll,
    clearErrors,
    clearError,
  }
}

// Export validators for direct use
export { validators }

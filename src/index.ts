import type { App, Plugin } from 'vue'
import PrimeVue from 'primevue/config'
import './themes/style.css'

// Components
import { Button } from './components/Button'
import { Card } from './components/Card'
import Theme from './themes/themes'

// Composables
export { useQubitValidation } from './composables/useQubitValidation'
export { useQubitFormat } from './composables/useQubitFormat'

// Utils
export { formatters } from './utils/formatters'
export { validators, validate } from './utils/validators'

// Types
export * from './types'

// Export components
export { Button, Card }

// Main plugin
const QComponents: Plugin = {
  install(app: App, options = {}) {
    // Setup PrimeVue with Qubit theme
    app.use(PrimeVue, {
      theme: {
        preset: Theme,
        options: {
          prefix: 'q',
          darkModeSelector: '.dark-mode',
          cssLayer: false,
        },
      },
    })

    // Register components globally
    app.component('Button', Button)
    app.component('Card', Card)

    // Provide Qubit config
    app.provide('qubitConfig', {
      brandName: 'Qubit Solutions',
      dateFormat: 'DD/MM/YYYY',
      currencySymbol: 'RM',
      ...options,
    })
  },
}

export default QComponents

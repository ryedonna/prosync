import { definePreset } from '@primevue/themes'
import Aura from '@primevue/themes/aura'

// Qubit Solutions Design System
export const qubitColors = {
  primary: {
    50: '#e6f2ff',
    100: '#b3d9ff',
    200: '#80bfff',
    300: '#4da6ff',
    400: '#1a8cff',
    500: '#0066cc', // Main Qubit Blue
    600: '#0052a3',
    700: '#003d7a',
    800: '#002952',
    900: '#001429',
    950: '#000a14',
  },
  success: {
    50: '#e8f5e9',
    100: '#c3e6c3',
    200: '#9ed69e',
    300: '#79c679',
    400: '#54b654',
    500: '#28a745', // Qubit Green
    600: '#218838',
    700: '#1a692a',
    800: '#134a1c',
    900: '#0c2b0e',
    950: '#061507',
  },
  danger: {
    50: '#fde8e8',
    100: '#f8b9ba',
    200: '#f48a8c',
    300: '#ef5b5e',
    400: '#eb2c30',
    500: '#dc3545', // Qubit Red
    600: '#c82333',
    700: '#a71d2a',
    800: '#861821',
    900: '#651218',
    950: '#32090c',
  },
}

// Extend Aura theme with Qubit customizations
const Theme = definePreset(Aura, {
  semantic: {
    primary: qubitColors.primary,
    colorScheme: {
      light: {
        primary: {
          color: qubitColors.primary[500],
          inverseColor: '#ffffff',
          hoverColor: qubitColors.primary[600],
          activeColor: qubitColors.primary[700],
        },
        success: {
          color: qubitColors.success[500],
          inverseColor: '#ffffff',
          hoverColor: qubitColors.success[600],
          activeColor: qubitColors.success[700],
        },
        danger: {
          color: qubitColors.danger[500],
          inverseColor: '#ffffff',
          hoverColor: qubitColors.danger[600],
          activeColor: qubitColors.danger[700],
        },
        surface: {
          0: '#ffffff',
          50: '#f8f9fa',
          100: '#f1f3f5',
          200: '#e9ecef',
          300: '#dee2e6',
          400: '#ced4da',
          500: '#adb5bd',
          600: '#868e96',
          700: '#495057',
          800: '#343a40',
          900: '#212529',
          950: '#16191d',
        },
      },
    },
  },
  components: {
    button: {
      borderRadius: '8px',
      paddingX: '1.25rem',
      paddingY: '0.625rem',
      fontSize: '1rem',
      fontWeight: '600',
      transition: 'all 0.2s ease',
    },
    card: {
      borderRadius: '12px',
      shadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
    },
    inputtext: {
      borderRadius: '8px',
      paddingX: '0.875rem',
      paddingY: '0.625rem',
    },
  },
})

export default Theme

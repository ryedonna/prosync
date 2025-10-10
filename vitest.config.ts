import { fileURLToPath, URL } from 'node:url'
import { resolve } from 'path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.js'),
      name: 'QComponents',
      fileName: (format) => `index.${format}.js`,
      formats: ['es', 'umd'],
    },
    rollupOptions: {
      external: [
        'vue',
        'primevue',
        /^primevue\/.+/,
        '@primevue/themes',
        'date-fns',
        'lodash-es',
        'zod',
      ],
      output: {
        globals: {
          vue: 'Vue',
          primevue: 'PrimeVue',
          '@primevue/themes': 'PrimeVueThemes',
          'date-fns': 'dateFns',
          'lodash-es': 'lodashEs',
          zod: 'zod',
        },
        assetFileNames: (assetInfo) => {
          if (assetInfo.name === 'style.css') return 'style.css'
          return assetInfo.name || ''
        },
      },
    },
  },
})

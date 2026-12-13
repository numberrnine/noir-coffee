import { defineConfig } from 'vite'
import ru from './src/features/i18n/locales/ru.js'
import en from './src/features/i18n/locales/en.js'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'noir-hours',
      transformIndexHtml(html) {
        return html
          .replaceAll('__HOURS_RU__', ru.hours.daily)
          .replaceAll('__HOURS_EN__', en.hours.daily)
      },
    },
  ],
  server: {
    port: 5173,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
})

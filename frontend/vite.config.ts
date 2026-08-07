import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  server: {
    port: 8080,
  },
  preview: {
    port: 8080,
  },
  test: {
    environment: 'happy-dom',
  },
})

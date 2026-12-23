import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  base: '/ccomunes-web-portal/',
  plugins: [vue()],
  build: {
    cssCodeSplit: false,
  },
})

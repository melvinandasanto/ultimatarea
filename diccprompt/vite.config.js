import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/pw2_202603/',
  plugins: [
    react(),
    tailwindcss()
  ]
})

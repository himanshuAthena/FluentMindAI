import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    // Every route is already lazy-loaded; the main chunk is shared framework/vendor
    // code (React, Recharts core, Radix primitives) that all routes need up front.
    chunkSizeWarningLimit: 600,
  },
})

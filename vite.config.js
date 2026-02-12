import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { tanstackRouter } from '@tanstack/router-plugin/vite'
import tailwindcss from '@tailwindcss/vite'
import Path from 'node:path'

// https://vite.dev/config/
export default defineConfig({
 
  plugins: [tailwindcss(),
    react(),
  tanstackRouter({
    target: 'react',
    autoCodeSPlitting: true,
    disableType: true,
  })  
  ],
  resolve: {
    alias: {
      '@': Path.resolve(__dirname, "./src")
    }
  }
})

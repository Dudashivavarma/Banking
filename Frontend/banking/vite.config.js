import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/CHIKLI-BANK/',
  server: {
    allowedHosts: ['sb-3h3eu7ijwofk.vercel.run'],
  },
})

import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Sends API calls to the local backend, as frontend/vercel.json does on the live site.
  server: { proxy: { '/api': 'http://localhost:5000' } },
})

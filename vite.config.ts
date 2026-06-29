import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // The GLB lives in pubic/ (filesystem typo) — serve it as the static root
  publicDir: 'pubic',
})

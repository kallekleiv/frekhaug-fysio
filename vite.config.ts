import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// SITE_BASE is set by the deploy workflow. It is empty once the site has its own domain.
export default defineConfig(({ command }) => ({
  base: command === 'build' && process.env.SITE_BASE ? `${process.env.SITE_BASE}/` : '/',
  plugins: [react()],
}))

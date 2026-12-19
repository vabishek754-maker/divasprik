import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { contentAdmin } from './scripts/admin-dev'

export default defineConfig({
  plugins: [contentAdmin(), react(), tailwindcss()],
  // Used only by lazy pages: prepare them at startup, not on the first visit to the page.
  optimizeDeps: { include: ['react-hook-form', '@hookform/resolvers/zod', 'zod'] },
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (!id.includes('node_modules')) return undefined
          if (/[\\/](three|three-stdlib|@react-three|maath|troika|camera-controls|meshline|stats-gl)[\\/]/.test(id)) return 'three'
          if (/[\\/](gsap|lenis)[\\/]/.test(id)) return 'motion-scroll'
          if (/[\\/](framer-motion|motion-dom|motion-utils)[\\/]/.test(id)) return 'motion'
          if (/[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/.test(id)) return 'react'
          return undefined
        },
      },
    },
  },
})

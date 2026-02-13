import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  define: {
    // buffer / amazon-cognito-identity-js expect Node's `global`; in browser use `window`
    global: 'window',
  },
  plugins: [
    react(),
    tailwindcss(),
  ],
  optimizeDeps: {
    include: ['react-router-dom', 'lucide-react', 'react-big-calendar'],
  },
  build: {
    outDir: 'dist',
    rollupOptions: {
      external: [],
    },
  },
})

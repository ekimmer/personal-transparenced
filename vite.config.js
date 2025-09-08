import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  optimizeDeps: {
    include: ['@supabase/supabase-js', 'react-router-dom', 'lucide-react', 'react-big-calendar'],
  },
  build: {
    outDir: 'dist',
    rollupOptions: {
      external: [],
    },
  },
})

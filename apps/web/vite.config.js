import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: ['@supabase/supabase-js', 'react-router-dom'],
  },
  build: {
    outDir: 'dist',
    commonjsOptions: {
      include: [/packages\/supabase/, /node_modules/],
    },
  },
})

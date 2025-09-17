import { createClient } from '@supabase/supabase-js'

// Detect environment based on domain
const isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
const isDevelopment = window.location.hostname === 'transparenced.com'

// Set configuration based on environment
let supabaseUrl, supabaseAnonKey

if (isLocalhost) {
  // Local development
  supabaseUrl = import.meta.env.VITE_SUPABASE_URL
  supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY
  console.log('🔧 Using LOCAL Supabase configuration')
} else if (isDevelopment) {
  // Production development domain
  supabaseUrl = import.meta.env.VITE_PROD_SUPABASE_URL
  supabaseAnonKey = import.meta.env.VITE_PROD_SUPABASE_ANON_KEY
  console.log('🚀 Using DEVELOPMENT Supabase configuration (transparenced.com)')
}

// Validate configuration
if (!supabaseUrl) {
  console.error('❌ Supabase URL is missing! Check your environment configuration.')
  throw new Error('Supabase URL is required')
}

if (!supabaseAnonKey) {
  console.error('❌ Supabase Anon Key is missing! Check your environment configuration.')
  throw new Error('Supabase Anon Key is required')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
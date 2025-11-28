import { createClient } from '@supabase/supabase-js'

// Check if running locally
const isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'

const PROD_URL = import.meta.env.VITE_PROD_SUPABASE_URL
const PROD_KEY = import.meta.env.VITE_PROD_SUPABASE_ANON_KEY

// Client configuration
const clientConfig = {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
    storage: window.localStorage,
  },
  global: {
    headers: {
      'X-Client-Info': 'tutor-insight-engine',
    }
  },
  db: {
    schema: 'public'
  }
}

// Use production database by default
let supabaseUrl, supabaseAnonKey

// Always use production for now (local Docker issues)
supabaseUrl = PROD_URL
supabaseAnonKey = PROD_KEY

// Validate configuration
if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Supabase configuration missing. Check your environment variables.')
}

// Create the client
const supabase = createClient(supabaseUrl, supabaseAnonKey, clientConfig)

// Export the client
export { supabase }

// Log initial configuration
console.log(`🌐 Website: ${isLocalhost ? 'local' : 'production'}`)
console.log(`🗄️ Database: production`)
console.log(`🔗 Supabase URL: ${supabaseUrl}`)
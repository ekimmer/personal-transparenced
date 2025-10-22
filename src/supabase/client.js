import { createClient } from '@supabase/supabase-js'

/**
 * Supabase Client Configuration
 * Automatically detects and connects to:
 * 1. Local Docker (http://localhost:54321) - for development
 * 2. Production Supabase - for deployed environments
 */

// Check if running locally
const isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'

// Local Docker Supabase defaults (from `npx supabase start`)
const LOCAL_SUPABASE_URL = 'http://localhost:54321'
const LOCAL_SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0'

// Determine Supabase URL and Key
let supabaseUrl, supabaseAnonKey

if (isLocalhost) {
  // Try to use local Docker Supabase first, fallback to production
  supabaseUrl = import.meta.env.VITE_SUPABASE_URL || LOCAL_SUPABASE_URL
  supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || LOCAL_SUPABASE_ANON_KEY
  
  console.log('🔧 Local development mode')
  console.log('📍 Supabase URL:', supabaseUrl)
  
  if (supabaseUrl === LOCAL_SUPABASE_URL) {
    console.log('🐳 Using local Docker Supabase')
    console.log('💡 Make sure Docker is running: npx supabase start')
  } else {
    console.log('☁️  Using production Supabase (set VITE_SUPABASE_URL for local Docker)')
  }
} else {
  // Production environment
  supabaseUrl = import.meta.env.VITE_PROD_SUPABASE_URL || import.meta.env.VITE_SUPABASE_URL
  supabaseAnonKey = import.meta.env.VITE_PROD_SUPABASE_ANON_KEY || import.meta.env.VITE_SUPABASE_ANON_KEY
  console.log('🚀 Production mode')
}

// Validate configuration
if (!supabaseUrl || !supabaseAnonKey) {
  console.error('❌ Supabase configuration missing!')
  console.error('URL:', supabaseUrl)
  console.error('Key:', supabaseAnonKey ? 'Present' : 'Missing')
  throw new Error('Supabase URL and Key are required')
}

// Create Supabase client with clean configuration
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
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
})

/**
 * Test Supabase connection
 * @returns {Promise<{connected: boolean, error: string|null}>}
 */
export const checkSupabaseConnection = async () => {
  try {
    const { error } = await supabase.auth.getSession()
    
    if (error) {
      console.warn('⚠️ Supabase connection issue:', error.message)
      return { connected: false, error: error.message }
    }
    
    console.log('✅ Supabase connected')
    return { connected: true, error: null }
  } catch (error) {
    console.error('❌ Supabase connection failed:', error.message)
    
    if (supabaseUrl === LOCAL_SUPABASE_URL) {
      console.error('💡 Start local Supabase: npx supabase start')
    }
    
    return { connected: false, error: error.message }
  }
}

/**
 * Enhanced error handler for Supabase operations
 */
export const handleSupabaseError = (error, operation = 'operation') => {
  console.error(`❌ Supabase ${operation} failed:`, error)
  
  // Connection errors
  if (error.message?.includes('connection refused') || error.message?.includes('ERR_CONNECTION_REFUSED')) {
    if (supabaseUrl === LOCAL_SUPABASE_URL) {
      return {
        userMessage: 'Local database not running. Start it with: npx supabase start',
        technicalMessage: 'Connection refused - Local Supabase not running',
        shouldRetry: true
      }
    }
    return {
      userMessage: 'Database connection failed. Please check your internet connection.',
      technicalMessage: 'Connection refused',
      shouldRetry: true
    }
  }
  
  // Network errors
  if (error.message?.includes('Failed to fetch') || error.message?.includes('fetch')) {
    return {
      userMessage: 'Network error. Please check your connection.',
      technicalMessage: 'Fetch failed',
      shouldRetry: true
    }
  }
  
  // Auth errors
  if (error.message?.includes('JWT') || error.message?.includes('token')) {
    return {
      userMessage: 'Session expired. Please log in again.',
      technicalMessage: 'JWT/Token error',
      shouldRetry: false
    }
  }
  
  // Default error
  return {
    userMessage: error.message || 'An unexpected error occurred',
    technicalMessage: error.message || 'Unknown error',
    shouldRetry: false
  }
}

// Log connection status on load (development only)
if (isLocalhost) {
  checkSupabaseConnection()
}

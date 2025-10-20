import { createClient } from '@supabase/supabase-js'

// Detect environment based on domain
const isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
const isDevelopment = window.location.hostname === 'transparenced.com'

// Set configuration based on environment
let supabaseUrl, supabaseAnonKey

if (isLocalhost) {
  // Local development - prefer PROD if VITE_SUPABASE_URL is not set
  supabaseUrl = import.meta.env.VITE_SUPABASE_URL || import.meta.env.VITE_PROD_SUPABASE_URL
  supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || import.meta.env.VITE_PROD_SUPABASE_ANON_KEY
  console.log('🔧 Using Supabase configuration for localhost')
  console.log('📍 URL:', supabaseUrl)
  console.log('🔑 Key starts with:', supabaseAnonKey?.substring(0, 20) + '...')
} else if (isDevelopment) {
  // Production development domain
  supabaseUrl = import.meta.env.VITE_PROD_SUPABASE_URL
  supabaseAnonKey = import.meta.env.VITE_PROD_SUPABASE_ANON_KEY
  console.log('🚀 Using DEVELOPMENT Supabase configuration (transparenced.com)')
} else {
  // Production (any other domain)
  supabaseUrl = import.meta.env.VITE_PROD_SUPABASE_URL || import.meta.env.VITE_SUPABASE_URL
  supabaseAnonKey = import.meta.env.VITE_PROD_SUPABASE_ANON_KEY || import.meta.env.VITE_SUPABASE_ANON_KEY
  console.log('🚀 Using PRODUCTION Supabase configuration')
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

// Create Supabase client with enhanced configuration
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    // Auto refresh tokens
    autoRefreshToken: true,
    // Persist session in localStorage
    persistSession: true,
    // Detect session in URL
    detectSessionInUrl: true,
    // Flow type for auth
    flowType: 'pkce'
  },
  // Global configuration
  global: {
    headers: {
      'X-Client-Info': 'tutor-insight-engine'
    }
  }
})

// Simple connection test function
export const checkSupabaseConnection = async () => {
  try {
    // Simple test: try to get the current session
    const { data, error } = await supabase.auth.getSession()
    
    if (error) {
      console.warn('⚠️ Supabase connection issue:', error.message)
      return { connected: false, error: error.message }
    }
    
    // Connection is healthy whether user is signed in or not
    // data.session will be null if not signed in, which is perfectly fine
    return { connected: true, error: null }
  } catch (error) {
    console.warn('⚠️ Supabase connection failed:', error.message)
    return { connected: false, error: error.message }
  }
}

// Enhanced error handler for Supabase operations
export const handleSupabaseError = (error, operation = 'operation') => {
  console.error(`❌ Supabase ${operation} failed:`, error)
  
  // Common error patterns and user-friendly messages
  if (error.message?.includes('connection refused') || error.message?.includes('ERR_CONNECTION_REFUSED')) {
    console.error('🚨 Supabase server is not running! Please start your local Supabase instance with: npx supabase start')
    return {
      userMessage: 'Database connection failed. Please ensure the database server is running.',
      technicalMessage: 'Connection refused - Supabase server not running',
      shouldRetry: true
    }
  }
  
  if (error.message?.includes('Failed to fetch')) {
    console.error('🚨 Network error - check your internet connection and Supabase server status')
    return {
      userMessage: 'Network connection failed. Please check your internet connection.',
      technicalMessage: 'Network fetch failed',
      shouldRetry: true
    }
  }
  
  if (error.message?.includes('JWT')) {
    console.error('🚨 Authentication token issue')
    return {
      userMessage: 'Authentication failed. Please try logging in again.',
      technicalMessage: 'JWT token error',
      shouldRetry: false
    }
  }
  
  // Default error handling
  return {
    userMessage: 'An unexpected error occurred. Please try again.',
    technicalMessage: error.message || 'Unknown error',
    shouldRetry: false
  }
}

// Optional: Initialize connection check on module load (only in development)
if (isLocalhost && import.meta.env.VITE_ENABLE_CONNECTION_CHECK === 'true') {
  // Only run health check if explicitly enabled
  checkSupabaseConnection().then(result => {
    if (!result.connected) {
      console.warn('⚠️ Supabase connection issues detected. Some features may not work properly.')
      console.warn('💡 To fix: Run "npx supabase start" in your terminal')
    }
  })
}
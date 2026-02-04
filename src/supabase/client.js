import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_PUBLIC_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    'Supabase env vars missing (VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY). Auth/DB may fail.'
  )
}

export const supabase = createClient(supabaseUrl || '', supabaseAnonKey || '')

/**
 * Normalize Supabase errors for consistent handling
 */
export function handleSupabaseError(err, context = '') {
  if (!err) return { message: 'Unknown error', shouldRetry: false, context }
  return {
    message: err?.message || 'Unknown error',
    code: err?.code,
    status: err?.status,
    shouldRetry: err?.code === 'PGRST301' || err?.status === 408,
    context
  }
}

/**
 * Check if Supabase is reachable (valid URL/key, network ok)
 */
export async function checkSupabaseConnection() {
  try {
    const { error } = await supabase.auth.getSession()
    if (error) return { ok: false, error: error.message }
    return { ok: true }
  } catch (e) {
    return { ok: false, error: e?.message || 'Connection failed' }
  }
}

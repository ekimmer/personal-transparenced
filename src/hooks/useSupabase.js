import { useState, useCallback } from 'react'
import { supabase, handleSupabaseError, checkSupabaseConnection } from '../supabase/client'

/**
 * Custom hook for Supabase operations with enhanced error handling
 * @param {Object} options - Configuration options
 * @param {boolean} options.autoRetry - Whether to automatically retry failed operations
 * @param {number} options.maxRetries - Maximum number of retry attempts
 * @param {number} options.retryDelay - Delay between retries in milliseconds
 */
export const useSupabase = (options = {}) => {
  const {
    autoRetry = false,
    maxRetries = 3,
    retryDelay = 1000
  } = options

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [connectionStatus, setConnectionStatus] = useState(null)

  // Check connection status
  const checkConnection = useCallback(async () => {
    const status = await checkSupabaseConnection()
    setConnectionStatus(status)
    return status
  }, [])

  // Enhanced query function with retry logic
  const query = useCallback(async (queryFn, retryCount = 0) => {
    setLoading(true)
    setError(null)

    try {
      const result = await queryFn()
      
      if (result.error) {
        const errorInfo = handleSupabaseError(result.error, 'query')
        setError(errorInfo)
        
        // Auto retry logic
        if (autoRetry && errorInfo.shouldRetry && retryCount < maxRetries) {
          console.log(`🔄 Retrying query (attempt ${retryCount + 1}/${maxRetries})...`)
          setTimeout(() => {
            query(queryFn, retryCount + 1)
          }, retryDelay * (retryCount + 1))
          return
        }
        
        return { data: null, error: errorInfo }
      }
      
      setLoading(false)
      return result
    } catch (err) {
      const errorInfo = handleSupabaseError(err, 'query')
      setError(errorInfo)
      setLoading(false)
      
      // Auto retry logic for caught errors
      if (autoRetry && errorInfo.shouldRetry && retryCount < maxRetries) {
        console.log(`🔄 Retrying query after error (attempt ${retryCount + 1}/${maxRetries})...`)
        setTimeout(() => {
          query(queryFn, retryCount + 1)
        }, retryDelay * (retryCount + 1))
        return
      }
      
      return { data: null, error: errorInfo }
    }
  }, [autoRetry, maxRetries, retryDelay])

  // Enhanced auth operations
  const auth = {
    signUp: useCallback(async (email, password, metadata = {}) => {
      return await query(() => supabase.auth.signUp({
        email,
        password,
        options: { data: metadata }
      }))
    }, [query]),

    signIn: useCallback(async (email, password) => {
      return await query(() => supabase.auth.signInWithPassword({
        email,
        password
      }))
    }, [query]),

    signOut: useCallback(async () => {
      return await query(() => supabase.auth.signOut())
    }, [query]),

    getSession: useCallback(async () => {
      return await query(() => supabase.auth.getSession())
    }, [query]),

    resetPassword: useCallback(async (email) => {
      return await query(() => supabase.auth.resetPasswordForEmail(email))
    }, [query])
  }

  // Enhanced database operations
  const db = {
    select: useCallback(async (table, options = {}) => {
      return await query(() => {
        let query = supabase.from(table).select(options.columns || '*')
        
        if (options.filter) {
          Object.entries(options.filter).forEach(([column, value]) => {
            query = query.eq(column, value)
          })
        }
        
        if (options.orderBy) {
          query = query.order(options.orderBy.column, { ascending: options.orderBy.ascending !== false })
        }
        
        if (options.limit) {
          query = query.limit(options.limit)
        }
        
        return query
      })
    }, [query]),

    insert: useCallback(async (table, data) => {
      return await query(() => supabase.from(table).insert(data))
    }, [query]),

    update: useCallback(async (table, data, filter) => {
      return await query(() => {
        let query = supabase.from(table).update(data)
        
        if (filter) {
          Object.entries(filter).forEach(([column, value]) => {
            query = query.eq(column, value)
          })
        }
        
        return query
      })
    }, [query]),

    delete: useCallback(async (table, filter) => {
      return await query(() => {
        let query = supabase.from(table).delete()
        
        if (filter) {
          Object.entries(filter).forEach(([column, value]) => {
            query = query.eq(column, value)
          })
        }
        
        return query
      })
    }, [query])
  }

  // Clear error state
  const clearError = useCallback(() => {
    setError(null)
  }, [])

  return {
    supabase,
    loading,
    error,
    connectionStatus,
    checkConnection,
    query,
    auth,
    db,
    clearError
  }
}

export default useSupabase

import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '@tutor/supabase'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Fetch user on initial load
  useEffect(() => {
    const getSession = async () => {
      const { data, error } = await supabase.auth.getSession()
      if (error) console.error(error)
      setUser(data?.session?.user ?? null)
      setLoading(false)
    }

    getSession()

    // Listen for auth changes (login, logout, etc.)
    const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null)
    })

    return () => {
      listener.subscription.unsubscribe()
    }
  }, [])

  const login = async ({ email, password }) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw error
  }

  const logout = async () => {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
  }

  const signup = async ({ email, password }) => {
    const { error } = await supabase.auth.signUp({ email, password })
    if (error) throw error
  }

  //add real authentication here
  const role = "tutor";

  return (
    <AuthContext.Provider value={{ user, signup, login, logout, loading, role }}>
      {children}
    </AuthContext.Provider>
  )
}

// Custom hook to use auth context
export { AuthContext }
export const useAuth = () => useContext(AuthContext)
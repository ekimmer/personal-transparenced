import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../supabase/client'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [role, setRole] = useState("unsigned")
  const [connectionError, setConnectionError] = useState(null)

  // Fetch user session on initial load
  useEffect(() => {
    const getSession = async () => {
      try {
        const { data, error } = await supabase.auth.getSession()
        
        if (error) {
          console.error('Session error:', error.message)
          setConnectionError(error.message)
        }

        const sessionUser = data?.session?.user ?? null
        setUser(sessionUser)
        setLoading(false)

        if (sessionUser) {
          try {
            const { data: profile, error: profileError } = await supabase
              .from('profiles')
              .select('role')
              .eq("id", sessionUser.id)
              .single();

            if (profileError) {
              console.error("Error fetching profile:", profileError.message);
              // If profile doesn't exist yet (user hasn't confirmed email), set role to pending
              if (profileError.code === 'PGRST116') {
                setRole('pending');
              }
            } else {
              setRole(profile.role)
            }
          } catch (profileErr) {
            console.error("Profile fetch failed:", profileErr.message)
            setRole('unsigned')
          }
        }
      } catch (err) {
        console.error('Session initialization failed:', err.message)
        setConnectionError(err.message)
        setLoading(false)
      }
    }

    getSession()

    // Listen for auth state changes (login, logout, etc)
    const { data: listener } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        try {
          const sessionUser = session?.user ?? null
          setUser(sessionUser)

          // If user logs in, fetch their profile
          if (sessionUser && event === 'SIGNED_IN') {
            try {
              // Add a small delay to ensure the profile is created after email confirmation
              await new Promise(resolve => setTimeout(resolve, 1000));
              
              const { data: profile, error: profileError } = await supabase
                .from('profiles')
                .select('role')
                .eq("id", sessionUser.id)
                .single();

              if (profileError) {
                console.error("Error fetching profile:", profileError.message);
                // If profile doesn't exist yet (user hasn't confirmed email), set role to pending
                if (profileError.code === 'PGRST116') {
                  setRole('pending');
                }
              } else {
                setRole(profile.role)
              }
            } catch (profileErr) {
              console.error("Profile fetch failed:", profileErr.message)
              setRole('unsigned')
            }
          } else if (!sessionUser) {
            // User logged out, reset role
            setRole('unsigned');
          }
        } catch (err) {
          console.error('Auth state change error:', err.message)
        }
      }
    )
    // manualLogout()
    return () => {
      listener.subscription.unsubscribe()
    }
  }, [])

  const login = async ({ email, password }) => {
    try {
      // Use Supabase client for authentication
      const { data, error } = await supabase.auth.signInWithPassword({ email, password })
      
      if (error) {
        throw new Error(error.message)
      }

      // Check user's role in the profiles table
      if (data.user && data.user.id) {
        try {
          const { data: profileData, error: profileError } = await supabase
            .from('profiles')
            .select('role, status')
            .eq('id', data.user.id)
            .single()

          if (profileError) {
            console.error('Error fetching profile:', profileError.message)
            // If profile doesn't exist, allow login (user might be new)
            return data
          }

          console.log("profileData", profileData)
          
          if (profileData) {
            // Check if user is pending approval
            if (profileData.role === 'pending' || profileData.status === 'pending') {
              // Log out the user immediately since they shouldn't be logged in
              await supabase.auth.signOut()
              throw new Error('Your account is pending approval. Please wait for an administrator to approve your account before logging in.')
            }
          }
        } catch (profileErr) {
          console.error('Profile fetch failed during login:', profileErr.message)
          // Allow login to continue even if profile fetch fails
        }
      }

      return data
    } catch (err) {
      throw new Error(err.message)
    }
  }

  // Manual logout that bypasses Supabase client
  const manualLogout = () => {
    console.log("🔄 Performing manual logout...")
    try {
      // Clear all Supabase-related localStorage
      const keysToRemove = Object.keys(localStorage).filter(key => 
        key.includes('supabase') || key.includes('auth') || key.includes('sb-')
      )
      
      console.log("Clearing localStorage keys:", keysToRemove)
      keysToRemove.forEach(key => {
        localStorage.removeItem(key)
        console.log(`Removed: ${key}`)
      })
      
      // Clear local state
      setUser(null)
      setRole('unsigned')
      
      console.log("✅ Manual logout completed")
      return true
    } catch (err) {
      console.error("Manual logout failed:", err)
      return false
    }
  }

  const logout = async () => {
    console.log("logout")
    try {
      console.log(1)
      
      // Check current session first
      const { data: sessionData, error: sessionError } = await supabase.auth.getSession()
      console.log("Current session:", sessionData)
      console.log("Session error:", sessionError)
      
      // If no session, just clear local state
      if (!sessionData?.session) {
        console.log("No active session found, clearing local state only")
        setUser(null)
        setRole('unsigned')
        return
      }
      
      // Try Supabase logout with timeout
      console.log("Attempting Supabase logout...")
      const signOutPromise = supabase.auth.signOut()
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Logout timeout after 3 seconds')), 3000)
      )
      
      try {
        const { error } = await Promise.race([signOutPromise, timeoutPromise])
        console.log(2)
        
        if (error) {
          console.error('Supabase logout error:', error.message)
        } else {
          console.log('Supabase logout successful')
        }
      } catch (timeoutErr) {
        console.log('Supabase logout timed out, using manual logout')
        manualLogout()
        return // Don't throw error if manual logout worked
      }
      
      // Clear local state
      setUser(null)
      setRole('unsigned')
    } catch (err) {
      console.error('Logout error:', err)
      
      // Always clear local state, even on error
      setUser(null)
      setRole('unsigned')
      
      // Try manual logout as fallback
      console.log('Attempting manual logout as fallback...')
      manualLogout()
    }
  }

  const signup = async ({ fullName, email, password }) => {
    try {
      // Use Supabase client for signup
      const redirectUrl = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
        ? 'http://localhost:5173/confirm-email'
        : `${import.meta.env.VITE_APP_URL || 'http://localhost:5173'}/confirm-email`

      const { data: signupData, error: signupError } = await supabase.auth.signUp(
        {
          email,
          password,
          options: {
            data: { display_name: fullName },
            emailRedirectTo: redirectUrl
          }
        }
      )
      
      if (signupError) {
        throw new Error(signupError.message)
      }

      // Insert audit log (non-blocking)
      if (signupData.user) {
        try {
          const { error: auditError } = await supabase.from("audit_logs").insert({
            user_id: signupData.user.id,
            action: "USER_SIGNUP",
            description: `User signed up with email ${email}`
          })
          
          if (auditError) {
            console.warn('Audit log insertion failed, but continuing with signup:', auditError.message)
          } else {
            console.log('Audit log inserted successfully')
          }
        } catch (auditErr) {
          console.warn('Audit log insertion failed, but continuing with signup:', auditErr.message)
        }
      }

      return signupData
    } catch (err) {
      throw new Error(err.message)
    }
  }

  const signInWithGoogle = async () => {
    try {
      const redirectUrl = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
        ? 'http://localhost:5173/confirm-email'
        : `${import.meta.env.VITE_APP_URL || 'http://localhost:5173'}/confirm-email`

      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: redirectUrl
        }
      })

      if (error) {
        throw new Error(error.message)
      }

      return data
    } catch (err) {
      throw new Error(err.message)
    }
  }

  // Clear connection error
  const clearConnectionError = () => {
    setConnectionError(null)
  }

  return (
    <AuthContext.Provider value={{ 
      user, 
      signup, 
      login, 
      logout, 
      loading, 
      role, 
      connectionError,
      clearConnectionError,
      signInWithGoogle
    }}>
      {children}
    </AuthContext.Provider>
  )
}

// Custom hook to use auth context
export { AuthContext }
export const useAuth = () => useContext(AuthContext)

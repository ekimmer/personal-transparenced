import { createContext, useContext, useEffect, useState } from 'react'
import { supabase, handleSupabaseError, checkSupabaseConnection } from '../supabase/client'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [role, setRole] = useState("unsigned")
  const [connectionError, setConnectionError] = useState(null)

  // Check Supabase connection on mount
  useEffect(() => {
    const checkConnection = async () => {
      const connectionStatus = await checkSupabaseConnection()
      if (!connectionStatus.connected) {
        setConnectionError(connectionStatus.error)
        console.warn('⚠️ Supabase connection issues detected')
      }
    }
    checkConnection()
  }, [])

  // Fetch user session on initial load
  useEffect(() => {
    const getSession = async () => {
      try {
        const { data, error } = await supabase.auth.getSession()
        
        if (error) {
          const errorInfo = handleSupabaseError(error, 'getSession')
          console.error('Session error:', errorInfo.technicalMessage)
          setConnectionError(errorInfo.userMessage)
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
              const errorInfo = handleSupabaseError(profileError, 'fetchProfile')
              console.error("Error fetching profile:", errorInfo.technicalMessage);
              // If profile doesn't exist yet (user hasn't confirmed email), set role to pending
              if (profileError.code === 'PGRST116') {
                setRole('pending');
              }
            } else {
              setRole(profile.role)
            }
          } catch (profileErr) {
            const errorInfo = handleSupabaseError(profileErr, 'fetchProfile')
            console.error("Profile fetch failed:", errorInfo.technicalMessage)
            setRole('unsigned')
          }
        }
      } catch (err) {
        const errorInfo = handleSupabaseError(err, 'getSession')
        console.error('Session initialization failed:', errorInfo.technicalMessage)
        setConnectionError(errorInfo.userMessage)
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
              const { data: profile, error: profileError } = await supabase
                .from('profiles')
                .select('role')
                .eq("id", sessionUser.id)
                .single();

              if (profileError) {
                const errorInfo = handleSupabaseError(profileError, 'fetchProfile')
                console.error("Error fetching profile:", errorInfo.technicalMessage);
                // If profile doesn't exist yet (user hasn't confirmed email), set role to pending
                if (profileError.code === 'PGRST116') {
                  setRole('pending');
                }
              } else {
                setRole(profile.role)
              }
            } catch (profileErr) {
              const errorInfo = handleSupabaseError(profileErr, 'fetchProfile')
              console.error("Profile fetch failed:", errorInfo.technicalMessage)
              setRole('unsigned')
            }
          } else if (!sessionUser) {
            // User logged out, reset role
            setRole('unsigned');
          }
        } catch (err) {
          const errorInfo = handleSupabaseError(err, 'authStateChange')
          console.error('Auth state change error:', errorInfo.technicalMessage)
        }
      }
    )

    return () => {
      listener.subscription.unsubscribe()
    }
  }, [])

  const login = async ({ email, password }) => {
    try {
      // Use Supabase client for authentication
      const { data, error } = await supabase.auth.signInWithPassword({ email, password })
      
      if (error) {
        const errorInfo = handleSupabaseError(error, 'login')
        throw new Error(errorInfo.userMessage)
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
            const errorInfo = handleSupabaseError(profileError, 'fetchProfile')
            console.error('Error fetching profile:', errorInfo.technicalMessage)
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
          const errorInfo = handleSupabaseError(profileErr, 'fetchProfile')
          console.error('Profile fetch failed during login:', errorInfo.technicalMessage)
          // Allow login to continue even if profile fetch fails
        }
      }

      return data
    } catch (err) {
      const errorInfo = handleSupabaseError(err, 'login')
      throw new Error(errorInfo.userMessage)
    }
  }

  const logout = async () => {
    try {
      const { error } = await supabase.auth.signOut()
      if (error) {
        const errorInfo = handleSupabaseError(error, 'logout')
        console.error('Logout error:', errorInfo.technicalMessage)
      }
      
      // Clear local state
      setUser(null)
      setRole('unsigned')
    } catch (err) {
      console.error('Logout error:', err)
      // Even if there's an error, clear local state
      setUser(null)
      setRole('unsigned')
      throw err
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
        const errorInfo = handleSupabaseError(signupError, 'signup')
        throw new Error(errorInfo.userMessage)
      }

      // Insert audit log (non-blocking)
      if (signupData.user) {
        try {
          await supabase.from("audit_logs").insert({
            user_id: signupData.user.id,
            action: "USER_SIGNUP",
            description: `User signed up with email ${email}`
          })
        } catch (auditErr) {
          const errorInfo = handleSupabaseError(auditErr, 'auditLog')
          console.warn('Audit log insertion failed, but continuing with signup:', errorInfo.technicalMessage)
        }
      }

      return signupData
    } catch (err) {
      const errorInfo = handleSupabaseError(err, 'signup')
      throw new Error(errorInfo.userMessage)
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
        const errorInfo = handleSupabaseError(error, 'googleSignIn')
        throw new Error(errorInfo.userMessage)
      }

      return data
    } catch (err) {
      const errorInfo = handleSupabaseError(err, 'googleSignIn')
      throw new Error(errorInfo.userMessage)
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

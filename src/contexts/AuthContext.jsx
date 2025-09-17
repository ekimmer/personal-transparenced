import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../supabase/client'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [role, setRole] = useState("unsigned")

  // Fetch user session on initial load
  useEffect(() => {
    const getSession = async () => {
      const { data, error } = await supabase.auth.getSession()
      if (error) {
        console.error(error)
      }

      const sessionUser = data?.session?.user ?? null
      setUser(sessionUser)
      setLoading(false)

      if (sessionUser) {
        const { data: profile, error: profileError } = await supabase
          .from('profiles')
          .select('role')
          .eq("id", sessionUser.id)
          .single();

        if (profileError) {
          console.error("Error fetching profile:", profileError);
          // If profile doesn't exist yet (user hasn't confirmed email), set role to pending
          if (profileError.code === 'PGRST116') {
            setRole('pending');
          }
        } else {
          setRole(profile.role)
        }
      }
    }

    getSession()

    // Listen for auth state changes (login, logout, etc)
    const { data: listener } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        const sessionUser = session?.user ?? null
        setUser(sessionUser)

        // If user logs in, fetch their profile
        if (sessionUser && event === 'SIGNED_IN') {
          const { data: profile, error: profileError } = await supabase
            .from('profiles')
            .select('role')
            .eq("id", sessionUser.id)
            .single();

          if (profileError) {
            console.error("Error fetching profile:", profileError);
            // If profile doesn't exist yet (user hasn't confirmed email), set role to pending
            if (profileError.code === 'PGRST116') {
              setRole('pending');
            }
          } else {
            setRole(profile.role)
          }
         } else if (!sessionUser) {
           // User logged out, reset role
           setRole('unsigned');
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
      if (error) throw error

      // Check user's role in the profiles table
      if (data.user && data.user.id) {
        const { data: profileData, error: profileError } = await supabase
          .from('profiles')
          .select('role, status')
          .eq('id', data.user.id)
          .single()

        if (profileError) {
          console.error('Error fetching profile:', profileError)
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
      }

      return data
    } catch (err) {
      throw err
    }
  }

  const logout = async () => {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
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
      
      if (signupError) throw signupError

      // Insert audit log (non-blocking)
      if (signupData.user) {
        try {
          await supabase.from("audit_logs").insert({
            user_id: signupData.user.id,
            action: "USER_SIGNUP",
            description: `User signed up with email ${email}`
          })
        } catch (auditErr) {
          console.warn('Audit log insertion failed, but continuing with signup:', auditErr)
        }
      }

      return signupData
    } catch (err) {
      throw err
    }
  }

  return (
    <AuthContext.Provider value={{ user, signup, login, logout, loading, role }}>
      {children}
    </AuthContext.Provider>
  )
}

// Custom hook to use auth context
export { AuthContext }
export const useAuth = () => useContext(AuthContext)

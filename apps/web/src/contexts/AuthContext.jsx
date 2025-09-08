import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../supabase/client'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [role, setRole] = useState("pending")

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

      if(sessionUser) {
        const { data: profile, error: profileError } = await supabase
          .from('profiles')
          .select('role')
          .eq("id", sessionUser.id)
          .single();

        if (profileError) {
          console.error("Error fetching profile:", profileError);
        } else {
          setRole(profile.role)
        }
      }
    }

    getSession()

    // Listen for auth state changes (login, logout, etc)
    const { data: listener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        const sessionUser = session?.user ?? null
        setUser(sessionUser)
      }
    )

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

  const signup = async ({ fullName, email, password }) => {
    // 1. Create the user
    const { data: signupData, error: signupError } = await supabase.auth.signUp(
      {
      email,
      password,
      options: {
        data: { display_name: fullName }  // Custom user metadata
      }
      },
      { emailRedirectTo: 'http://localhost:5173/confirm-email' }
    )
    if (signupError) throw signupError

    const { error: auditError } = await supabase.from("audit_logs").insert({
      user_id: signupData.user.id,
      action: "USER_SIGNUP",
      description: `User signed up with email ${email}`
    })
    if (auditError) throw auditError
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

// import { useAuth } from '@tutor/frontend'
import { useAuth } from './AuthContext'
import { createContext, useContext, useEffect, useState } from 'react'
import { calculateROI } from '../utils/calculations/roi'

const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const { role: authRole, user } = useAuth()
    
    // Initialize role from localStorage synchronously if available (fixes refresh issue)
    // Note: user might not be available on first render, so we'll update in useEffect
    const [role, setRole] = useState(authRole);
    const [loading, setLoading] = useState(true);

    const isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    const isDevops = authRole === 'devops' || isLocal

    useEffect(() => {
        if(!user) {
            setLoading(false);
            setRole('unsigned');
            return;
        }

        const id = user?.id;
        
        if(id) {
            const temprole = localStorage.getItem(id);
            if(temprole) {
                setRole(temprole);
            } else {
                // If no role in localStorage, use authRole
                setRole(authRole);
            }
        } else {
            // If no user ID, use authRole
            setRole(authRole);
        }
        
        // Only set loading to false when we have both user and role
        if (user && (role || authRole)) {
            setLoading(false);
        }
    }, [user, authRole])

    const changeRole = (newRole) => {
        if(!isDevops) return;
        setRole(newRole)
        localStorage.setItem(user?.id || 'local', newRole)
    }

    return (
    <UserContext.Provider value={{ role, changeRole, isDevops, loading, user }}>
        {children}
    </UserContext.Provider>
    )
}

export { UserContext }
export const useUser = () => useContext(UserContext)
import { useAuth } from '@tutor/frontend'
import { createContext, useContext, useEffect, useState } from 'react'

const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const { role: authRole, user } = useAuth()
    const [role, setRole] = useState(authRole);
    const [loading, setLoading] = useState(true);

    const isDevops = authRole === 'devops'

    useEffect(() => {
        const id = user?.id;
        if(id) {
            const temprole = localStorage.getItem(id);
            if(temprole) setRole (temprole)
        }
        setLoading(false)
    }, [user, authRole])

    const changeRole = (newRole) => {
        if(!isDevops) return;
        setRole(newRole)
        localStorage.setItem(user.id, newRole)
    }

    return (
    <UserContext.Provider value={{ role, changeRole, isDevops, loading, user }}>
        {children}
    </UserContext.Provider>
    )
}

export { UserContext }
export const useUser = () => useContext(UserContext)
import { useAuth } from '@tutor/frontend'
import { createContext, useContext, useEffect, useState } from 'react'

const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const { role: authRole } = useAuth()
    const [role, setRole] = useState(authRole);

    const isDevops = authRole === 'devops'

    const changeRole = (newRole) => {
        console.log(newRole)
        if(!isDevops) return;
        setRole(newRole)
    }

    return (
    <UserContext.Provider value={{ role, changeRole, isDevops }}>
        {children}
    </UserContext.Provider>
    )
}

export { UserContext }
export const useUser = () => useContext(UserContext)
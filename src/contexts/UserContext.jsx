// import { useAuth } from '@tutor/frontend'
import { useAuth } from './AuthContext'
import { createContext, useContext, useEffect, useState } from 'react'
import { calculateROI } from '../utils/calculations/roi'

const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const { role: authRole, user } = useAuth()
    const [role, setRole] = useState(authRole);
    const [loading, setLoading] = useState(true);

    const isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    const isDevops = authRole === 'devops' || isLocal

    useEffect(() => {
        // console.log(calculateROI({
        //     sub_price: 399,
        //     num_tut: 5,
        //     std_per_tut: 5,
        //     sess_per_wk_per_std: 2,
        //     prc_per_sess: 50,
        //     admin_rate: 25,
        //     admin_hours_saved_per_wk: 1,
        //     families_retained_per_mth: 1,
        //     ref_interval: .3,
        //     prc_inc_per_sess: 5,
        //     tutor_pay_per_sess: 0,
        // }))
        if(!user) {
            setLoading(false);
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
    }, [user, authRole, role])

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
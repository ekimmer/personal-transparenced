import { useUser } from './contexts/UserContext'
import PublicPages from './publicspace/public'
import ParentPages from './parent/parent'
import AdminPages from './admin/admin'
import StudentPages from './student/student'
import TutorPages from './tutor/tutor'

import RoleSwitcher from './components/RoleSwitcher'

function App() {
  const { role: userRole, isDevops, loading } = useUser();

  if(loading) {
    return 
  }

  switch(userRole) {
    case 'admin':
      return (
        <>
          <AdminPages />
          {isDevops && (<RoleSwitcher />)}
        </>
      )
    case 'tutor':
      return (
        <>
          <TutorPages />
          {isDevops && (<RoleSwitcher />)}
        </>
      )
    case 'student':
      return (
        <>
          <StudentPages />
          {isDevops && (<RoleSwitcher />)}
        </>
      )
    case 'parent':
      return (
        <>
          <ParentPages />
          {isDevops && (<RoleSwitcher />)}
        </>
      )
    case 'unsigned':
      return (
        <>
          <PublicPages />
          {isDevops && (<RoleSwitcher />)}
        </>
      )
    case 'devops':
      return (
        <>
          <PublicPages />
          {isDevops && (<RoleSwitcher />)}
        </>
      )
    default:
      return (
        <PublicPages />
      )
  }
}

export default App

import { useAuth } from '@tutor/frontend'

import PublicPages from './publicspace/public'
import ParentPages from './parent/parent'
import AdminPages from './admin/admin'
import StudentPages from './student/student'
import TutorPages from './tutor/tutor'

function App() {
  const { role } = useAuth()

  switch(role) {
    case 'admin':
      return (
        <AdminPages />
      )
    case 'tutor':
      return (
        <TutorPages />
      )
    case 'student':
      return (
        <StudentPages />
      )
    case 'parent':
      return (
        <ParentPages />
      )
    case 'unsigned':
      return (
        <PublicPages />
      )
    default:
      return (
        <PublicPages />
      )
  }
}

export default App

import { useEffect } from 'react'
import { useUser } from './contexts/UserContext'
import AppRouter from './routes/Router'
const VERSION = '1.0.0'

function App() {
  const { loading, isDevops, role, user } = useUser();

  // useEffect(() => {
  //   if(!loading && user) {
  //     console.log('VERSION', VERSION)
  //     console.log('Welcome back, ', user?.user_metadata?.display_name)
  //     console.log('Role', role)
  //   }
  // }, [user, loading, role])

  if(loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-700"></div>
      </div>
    )
  }

  return (
    <>
      <AppRouter />
    </>
  )
}

export default App

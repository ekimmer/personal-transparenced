import { useEffect } from 'react'
import { useUser } from './contexts/UserContext'
import AppRouter from './routes/Router'
import ConnectionStatus from './components/ConnectionStatus'
import DevConnectionHelper from './components/DevConnectionHelper'

const VERSION = '1.0.0'

function App() {
  const { loading, isDevops, role, user } = useUser();

  useEffect(() => {
    console.log('VERSION', VERSION)
    console.log('Welcome back, ', user?.user_metadata?.display_name)
    console.log('Role', role)
    console.log("user", user)
  }, [user])

  if(loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-700"></div>
      </div>
    )
  }

  return (
    <>
      {/* <ConnectionStatus />
      <DevConnectionHelper /> */}
      <AppRouter />
    </>
  )
}

export default App

import { useUser } from './contexts/UserContext'
import AppRouter from './routes/Router'

function App() {
  const { loading } = useUser();

  if(loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-700"></div>
      </div>
    )
  }

  return <AppRouter />
}

export default App

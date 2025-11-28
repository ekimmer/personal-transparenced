import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
// import { AuthProvider } from '@tutor/frontend'
import { AuthProvider } from './contexts/AuthContext.jsx'
import { UserProvider } from './contexts/UserContext.jsx'
import { TestingProvider } from './contexts/TestingContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <UserProvider>
        <TestingProvider>
          <App />
        </TestingProvider>
      </UserProvider>
    </AuthProvider>
  </StrictMode>,
)

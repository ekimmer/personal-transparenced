import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import PublicLanding from './pages/PublicLanding'
import Login from './pages/Login'
import SignUpForm from './pages/Signup'
import ForgotPassword from './pages/ResetPassword'
import ConfirmEmail from './pages/ConfirmEmail'

import PublicLayout from './layouts/PublicLayout'

function PublicPages
() {
  return (
    <Router>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<PublicLanding />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUpForm />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/confirm-email" element={<ConfirmEmail />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default PublicPages


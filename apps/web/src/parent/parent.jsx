import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
// import PublicLanding from './pages/PublicLanding'
// import Login from './pages/Login'
// import SignUpForm from './pages/Signup'
// import ForgotPassword from './pages/ResetPassword'

import ParentLayout from './layouts/ParentLayout'
import ParentDashboard from './pages/Dashboard'

function ParentPages
() {
  return (
    <Router>
      <Routes>
        <Route element={<ParentLayout />}>
          <Route path="/" element={<ParentDashboard />} />
          <Route path="/dashboard" element={<ParentDashboard />} />
          <Route path="/students" element={<ParentDashboard />} />
          <Route path="/billings" element={<ParentDashboard />} />
          <Route path="/resources" element={<ParentDashboard />} />
          <Route path="/settings" element={<ParentDashboard />} />

          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default ParentPages
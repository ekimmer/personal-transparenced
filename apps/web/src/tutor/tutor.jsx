import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
// import PublicLanding from './pages/PublicLanding'
// import Login from './pages/Login'
// import SignUpForm from './pages/Signup'
// import ForgotPassword from './pages/ResetPassword'

import TutorLayout from './layouts/TutorLayout'
import ParentDashboard from '../parent/pages/Dashboard'

function TutorPages
() {
  return (
    <Router>
      <Routes>
        <Route element={<TutorLayout />}>
          <Route path="/" element={<ParentDashboard />} />
          <Route path="/dashboard" element={<ParentDashboard />} />
          <Route path="/jobs" element={<ParentDashboard />} />
          <Route path="/resources" element={<ParentDashboard />} />
          <Route path="/reports" element={<ParentDashboard />} />
          <Route path="/settings" element={<ParentDashboard />} />

          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default TutorPages
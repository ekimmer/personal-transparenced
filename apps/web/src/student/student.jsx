import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
// import PublicLanding from './pages/PublicLanding'
// import Login from './pages/Login'
// import SignUpForm from './pages/Signup'
// import ForgotPassword from './pages/ResetPassword'

import StudentLayout from './layouts/StudentLayout'
import ParentDashboard from '../parent/pages/Dashboard'

function StudentPages
() {
  return (
    <Router>
      <Routes>
        <Route element={<StudentLayout />}>
          <Route path="/" element={<ParentDashboard />} />
          <Route path="/dashboard" element={<ParentDashboard />} />
          <Route path="/jobs" element={<ParentDashboard />} />
          <Route path="/calendar" element={<ParentDashboard />} />
          <Route path="/reports" element={<ParentDashboard />} />
          <Route path="/settings" element={<ParentDashboard />} />

          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default StudentPages
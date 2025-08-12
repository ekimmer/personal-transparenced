import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
// import PublicLanding from './pages/PublicLanding'
// import Login from './pages/Login'
// import SignUpForm from './pages/Signup'
// import ForgotPassword from './pages/ResetPassword'

import AdminLayout from './layouts/AdminLayout'
import ParentDashboard from '../parent/pages/Dashboard'

function AdminPages
() {
  return (
    <Router>
      <Routes>
        <Route element={<AdminLayout />}>
          <Route path="/" element={<ParentDashboard />} />
          <Route path="/dashboard" element={<ParentDashboard />} />
          <Route path="/people" element={<ParentDashboard />} />
          <Route path="/reports" element={<ParentDashboard />} />
          <Route path="/growthplaybook" element={<ParentDashboard />} />
          <Route path="/system" element={<ParentDashboard />} />

          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default AdminPages
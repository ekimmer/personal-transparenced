import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Tutors from './pages/Tutors'
import Students from './pages/Students'

import SettingsLayout from '../components/settings/SettingsLayout'
//transparencEDU

import AdminLayout from './layouts/AdminLayout'
import ParentDashboard from '../parent/pages/Dashboard'

const id = 'u-admin-1'

function AdminPages
() {
  return (
    <Router>
      <Routes>
        <Route element={<AdminLayout />}>
          <Route path="/" element={<ParentDashboard />} />
          <Route path="/dashboard" element={<ParentDashboard />} />
          <Route path="/tutors" element={<Tutors />} />
          <Route path="/students" element={<Students />} />
          <Route path="/reports" element={<ParentDashboard />} />
          <Route path="/growthplaybook" element={<ParentDashboard />} />
          <Route path="/system" element={<ParentDashboard />} />
          <Route path='/settings' element={<SettingsLayout />} />

          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default AdminPages
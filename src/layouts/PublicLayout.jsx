// src/layouts/PublicLayout.jsx
import { useEffect } from 'react'
import PublicNavbar from '../components/PublicNavbar'
import { Outlet } from "react-router-dom"
import { useLocation } from "react-router-dom"

const utility_routes = [
  '/login',
  '/signup',
  '/forgot-password',
  '/confirm-email',
  '/setup-2fa',
]

export default function PublicLayout() {
  const location = useLocation()
  const isUtilityRoute = utility_routes.includes(location.pathname)
  
  return (
    <>
      {!isUtilityRoute && <PublicNavbar />}
      <main className="">
        <Outlet />
      </main>
    </>
  )
}

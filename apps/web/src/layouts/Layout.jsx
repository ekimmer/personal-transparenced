// src/components/Layout.jsx
import Navbar from '../components/navbar/Navbar'
import { Outlet } from "react-router-dom"

export default function Layout() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen px-4 md:px-8">
        <Outlet />
      </main>
    </>
  )
}

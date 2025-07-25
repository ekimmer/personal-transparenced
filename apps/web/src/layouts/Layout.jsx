// src/components/Layout.jsx
import Navbar from '../components/Navbar'
import { Outlet } from "react-router-dom"

export default function Layout() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen px-4 md:px-8">
        <Outlet /> {/* this renders the current route's content */}
      </main>
    </>
  )
}

// src/components/Layout.jsx
import Navbar from '../navbar/Navbar'
import { Outlet } from "react-router-dom"

export default function PublicLayout() {
  return (
    <>
      <Navbar />
      <main className="">
        <Outlet />
      </main>
    </>
  )
}

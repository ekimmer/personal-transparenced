// src/components/Navbar.jsx
import { NavLink } from "react-router-dom"

export default function Navbar() {
  return (
    <nav className="bg-white border-b shadow-sm px-4 py-3 flex justify-between items-center">
      {/* Logo / Title */}
      <NavLink to="/" className="text-xl font-bold text-purple-600">
        Tutor<span className="text-orange-500">IE</span>
      </NavLink>

      {/* Links */}
      <ul className="flex gap-6 text-sm font-medium text-gray-700">
        <NavItem to="/" label="Home" />
        <NavItem to="/about" label="About" />
        <NavItem to="/login" label="Login" />
      </ul>
    </nav>
  )
}

function NavItem({ to, label }) {
  return (
    <li>
      <NavLink
        to={to}
        className={({ isActive }) =>
          `hover:text-purple-600 transition ${
            isActive ? "text-purple-700 font-semibold" : ""
          }`
        }
      >
        {label}
      </NavLink>
    </li>
  )
}

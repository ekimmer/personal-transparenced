import { useState } from "react";
import { NavLink } from "react-router-dom";
import { publicRoutes } from "../constants/navigation";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 glass-card border-b border-white/10 shadow-lg px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo / Title */}
        <NavLink
          to="/"
          className="text-3xl font-extrabold tracking-tight cursor-pointer select-none group"
        >
          <span className="gradient-text group-hover:scale-105 transition-transform duration-300">
            Transparenc
          </span>
          <span className="text-orange-400 group-hover:text-orange-300 transition-colors duration-300">
            Ed
          </span>
        </NavLink>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex gap-8 text-sm font-medium">
          {Object.values(publicRoutes).map((route) => (
            <NavItem key={route.to} to={route.to} label={route.label} />
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 rounded-lg glass-button"
          aria-label="Toggle mobile menu"
        >
          <svg
            className="w-6 h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isMobileMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 ease-in-out ${
          isMobileMenuOpen
            ? "max-h-96 opacity-100 mt-4"
            : "max-h-0 opacity-0 overflow-hidden"
        }`}
      >
        <div className="glass-card p-6 rounded-2xl">
          <ul className="space-y-4">
            {Object.values(publicRoutes).map((route) => (
              <li key={route.to}>
                <NavLink
                  to={route.to}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `block py-3 px-4 rounded-lg transition-all duration-300 ${
                      isActive
                        ? "bg-orange-400 text-white font-semibold"
                        : "text-white hover:bg-white/10 hover:text-orange-200"
                    }`
                  }
                >
                  {route.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}

function NavItem({ to, label }) {
  return (
    <li>
      <NavLink
        to={to}
        className={({ isActive }) =>
          `relative py-2 px-4 rounded-lg transition-all duration-300 group ${
            isActive
              ? "text-orange-300 font-semibold bg-white/10"
              : "text-white hover:text-orange-200 hover:bg-white/5"
          }`
        }
      >
        {label}
        <span
          className={`absolute bottom-0 left-0 h-0.5 bg-orange-400 transition-all duration-300 ${
            "w-0 group-hover:w-full"
          }`}
        />
      </NavLink>
    </li>
  );
}
import { NavLink } from "react-router-dom";
import { publicRoutes } from "../../constants/navigation";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-gradient-to-br from-teal-600/80 to-indigo-700/80 backdrop-blur-md border-b border-white/10 shadow-sm px-6 py-4 flex justify-between items-center">
      {/* Logo / Title */}
      <NavLink
        to="/"
        className="text-2xl font-extrabold tracking-tight text-white cursor-pointer select-none"
      >
        <span className="italic">Transparenc</span>
        <span className="text-orange-500">Ed</span>
      </NavLink>

      {/* Links */}
      <ul className="hidden md:flex gap-8 text-sm font-medium text-white/90">
        {Object.values(publicRoutes).map((route) => (
          <NavItem key={route.to} to={route.to} label={route.label} />
        ))}
      </ul>
    </nav>
  );
}

function NavItem({ to, label }) {
  return (
    <li>
      <NavLink
        to={to}
        className={({ isActive }) =>
          `relative py-2 after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-orange-400 after:transition-all after:duration-300 hover:after:w-full select-none ${
            isActive
              ? "text-orange-300 after:w-full font-semibold"
              : "text-white hover:text-orange-200"
          }`
        }
      >
        {label}
      </NavLink>
    </li>
  );
}

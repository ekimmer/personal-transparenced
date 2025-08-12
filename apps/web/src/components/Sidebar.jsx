import { NavLink } from 'react-router-dom'

export default function Sidebar({ items }) {
  return (
    <aside className="w-60 min-h-screen bg-white border-r shadow-sm flex flex-col">
      {/* Spacer to push content down */}
      <div className="h-12"></div>

      <div className="mx-auto mb-4 w-28 h-28 flex items-center justify-center">
        <img
          src="/Icon3.png"
          alt="Logo"
          className="max-w-full max-h-full object-contain"
        />
      </div>

      {/* Navigation */}
      <nav className="flex flex-col mt-5 space-y-1 px-4">
        {Object.entries(items).map(([key, { to, label }]) => (
          <NavLink
            key={key}
            to={to}
            className={({ isActive }) =>
              `block rounded-md px-4 py-3 text-gray-700 font-medium hover:bg-orange-100 hover:text-orange-600 transition ${
                isActive ? 'bg-orange-200 text-orange-700 font-semibold' : ''
              }`
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

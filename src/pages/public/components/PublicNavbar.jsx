import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { publicRoutes } from '../../../constants/navigation';
import logoHeader from '../../../assets/logoheader.jpg';

const PublicNavbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleDropdown = (key) => {
    setOpenDropdown(openDropdown === key ? null : key);
  };

  // Helper function to check if dropdown has only one item
  const hasOnlyOneDropdownItem = (dropdown) => {
    return dropdown && Object.keys(dropdown).length === 1;
  };

  // Get the single dropdown item if it exists
  const getSingleDropdownItem = (dropdown) => {
    if (hasOnlyOneDropdownItem(dropdown)) {
      const [key, value] = Object.entries(dropdown)[0];
      return value;
    }
    return null;
  };

  // Filter navigation items to show only: Product, Solutions, Resources, Company
  const mainNavItems = ['Product', 'Solutions', 'Resources', 'Company'];

  return (
    <nav 
      className="bg-white border-b-2 border-gray-100 px-6 select-none relative z-50"
      style={{ height: '80px', minHeight: '80px', maxHeight: '80px' }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between h-full">
        {/* Left Section - Logo */}
        <div className="flex items-center h-full">
          <Link to="/" className="flex items-center hover:opacity-80 transition-opacity">
            <img 
              src={logoHeader} 
              alt="TransparencEd Logo" 
              className="w-52 h-52 rounded-full object-cover"
              style={{ marginTop: '-8px', marginBottom: '-8px' }}
            />
          </Link>
        </div>

        {/* Middle Section - Navigation Links */}
        <div className="hidden md:flex items-center gap-15">
          {mainNavItems.map((key) => {
            const route = publicRoutes[key];
            if (!route) return null;

            if (route.dropdown) {
              return (
                <div 
                  key={key}
                  className="relative group"
                  onMouseEnter={() => setOpenDropdown(key)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    className="relative flex items-center gap-2 text-gray-700 font-medium text-base transition-all duration-200 hover:text-[#2287AF] group"
                  >
                    <span className="relative">
                      {route.label}
                      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#2287AF] transition-all duration-200 group-hover:w-full"></span>
                    </span>
                    <svg 
                      className={`w-4 h-4 transition-transform duration-200 ${
                        openDropdown === key ? 'rotate-180' : ''
                      }`}
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  
                  {/* Dropdown Menu */}
                  <div 
                    className={`absolute left-0 mt-2 w-64 rounded-lg shadow-xl overflow-hidden transition-all duration-200 z-50 ${
                      openDropdown === key 
                        ? 'opacity-100 visible translate-y-0' 
                        : 'opacity-0 invisible -translate-y-2'
                    }`}
                    style={{ 
                      backgroundColor: '#ffffff',
                      border: '1px solid #e5e7eb',
                      boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)'
                    }}
                  >
                    <div className="py-2">
                      {Object.entries(route.dropdown).map(([subKey, subRoute]) => (
                        <NavLink
                          key={subKey}
                          to={subRoute.to}
                          className="group/item relative flex items-center px-4 py-3 transition-all duration-200 hover:translate-x-1 hover:bg-[#F5FBFF]"
                          style={{ 
                            color: '#111827',
                          }}
                        >
                          <span className="absolute left-0 top-0 bottom-0 w-0 bg-[#2287AF] transition-all duration-200 group-hover/item:w-1"></span>
                          <span className="font-medium text-sm relative z-10">{subRoute.label}</span>
                        </NavLink>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <NavLink
                key={key}
                to={route.to}
                className="relative text-gray-700 font-medium text-base transition-all duration-200 hover:text-[#2287AF] group"
              >
                <span className="relative">
                  {route.label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#2287AF] transition-all duration-200 group-hover:w-full"></span>
                </span>
              </NavLink>
            );
          })}
        </div>

        {/* Right Section - Log in and Get Started */}
        <div className="flex items-center gap-10">
          <Link 
            to="/login" 
            className="hidden md:block relative text-gray-700 font-medium text-base transition-all duration-200 hover:text-[#2287AF] group"
          >
            <span className="relative">
              Log in
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#2287AF] transition-all duration-200 group-hover:w-full"></span>
            </span>
          </Link>
          <Link 
            to="/signup"
            className="hidden md:block px-6 py-3 rounded-full bg-[#2287AF] text-white font-semibold text-base hover:bg-[#658EA9] transition-colors"
          >
            Get started
          </Link>
          
          {/* Mobile menu button */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100"
            aria-label="Toggle mobile menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 ease-in-out ${
          isMobileMenuOpen
            ? "max-h-[600px] opacity-100 mt-4"
            : "max-h-0 opacity-0 overflow-hidden"
        }`}
      >
        <div className="rounded-lg p-4 bg-gray-50 border border-gray-200">
          <ul className="space-y-2">
            {mainNavItems.map((key) => {
              const route = publicRoutes[key];
              if (!route) return null;

              if (route.dropdown) {
                return (
                  <li key={key}>
                    <button
                      onClick={() => toggleDropdown(key)}
                      className="w-full text-left px-4 py-3 rounded-lg transition-all duration-300 flex items-center justify-between text-gray-900 font-medium"
                      style={{ 
                        backgroundColor: openDropdown === key ? '#ffffff' : 'transparent'
                      }}
                    >
                      {route.label}
                      <svg 
                        className={`w-4 h-4 transition-transform duration-200 ${
                          openDropdown === key ? 'rotate-180' : ''
                        }`}
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    {openDropdown === key && (
                      <ul className="ml-4 mt-2 space-y-1">
                        {Object.entries(route.dropdown).map(([subKey, subRoute]) => (
                          <li key={subKey}>
                            <NavLink
                              to={subRoute.to}
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="relative flex items-center py-2 px-4 rounded-lg transition-all duration-300 text-gray-700 hover:bg-[#F5FBFF] hover:text-[#2287AF] group"
                            >
                              <span className="absolute left-0 top-0 bottom-0 w-0 bg-[#2287AF] rounded-l-lg transition-all duration-300 group-hover:w-1"></span>
                              <span className="relative z-10">{subRoute.label}</span>
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              }

              return (
                <li key={key}>
                  <NavLink
                    to={route.to}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="relative block py-3 px-4 rounded-lg transition-all duration-300 text-gray-900 font-medium hover:bg-[#F5FBFF] hover:text-[#2287AF] group"
                  >
                    <span className="absolute left-0 top-0 bottom-0 w-0 bg-[#2287AF] rounded-l-lg transition-all duration-300 group-hover:w-1"></span>
                    <span className="relative z-10">{route.label}</span>
                  </NavLink>
                </li>
              );
            })}
            <li className="pt-2 border-t border-gray-200">
              <Link
                to="/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="relative block py-3 px-4 rounded-lg transition-all duration-300 text-gray-900 font-medium hover:bg-[#F5FBFF] hover:text-[#2287AF] group"
              >
                <span className="absolute left-0 top-0 bottom-0 w-0 bg-[#2287AF] rounded-l-lg transition-all duration-300 group-hover:w-1"></span>
                <span className="relative z-10">Log in</span>
              </Link>
            </li>
            <li>
              <Link
                to="/signup"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-3 px-4 rounded-lg bg-[#14b8a6] text-white font-semibold text-center hover:bg-[#658EA9] transition-colors"
              >
                Get started
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default PublicNavbar;
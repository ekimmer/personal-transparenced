import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { publicRoutes } from '../constants/navigation';
import PublicThemeSwitcher from './PublicThemeSwitcher';

// Icon mappings for dropdown items
const dropdownIcons = {
  // Solutions
  'For Solo Tutors': '👨‍🏫',
  'For Tutoring Companies': '🏢',
  
  // Product
  'Overview': '🎯',
  'Sessions': '📹',
  'Health': '🏥',
  'People': '👥',
  'Pricing': '💰',
  
  // Resources
  'Tutoring Consultant Kit': '📦',
  'Templates & Scripts': '📝',
  'Case Studies': '📊',
  'Blog & Guides': '📚',
  
  // Partners
  'Affiliates & Referrals': '🤝',
  
  // Company
  'About': '🏛️',
  'Security & Privacy': '🔒',
  'Contact': '✉️'
};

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

  return (
    <nav 
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4 select-none"
      style={{ 
        backgroundColor: 'var(--theme-navbar-background)',
        borderBottom: '1px solid var(--theme-border)'
      }}
    >
      <div className="flex items-center justify-between">
        {/* Logo - Far Left */}
        <div className="ml-20 flex items-center space-x-4">
          <Link 
            to="/" 
            className="text-2xl font-bold hover:opacity-80 transition-opacity"
            style={{ color: 'var(--theme-primary)' }}
          >
            Transparenc<span style={{ color: 'var(--theme-accent)' }}>Ed</span>
          </Link>
        </div>

        {/* Desktop Navigation - Centered */}
        <div className="flex items-center space-x-4">
          {Object.entries(publicRoutes).map(([key, route]) => {
            // Skip Home, Login and Signup in main nav
            if (key === 'Home' || key === 'Login' || key === 'Signup') return null;

            // If dropdown has only one item, render as direct link
            if (route.dropdown && hasOnlyOneDropdownItem(route.dropdown)) {
              const singleItem = getSingleDropdownItem(route.dropdown);
              return (
                <NavLink
                  key={key}
                  to={singleItem.to}
                  className="px-4 py-2 font-medium hover:opacity-80 transition-opacity select-none"
                  style={{ color: 'var(--theme-text-dark)' }}
                >
                  {route.label}
                </NavLink>
              );
            }

            if (route.dropdown) {
              return (
                <div 
                  key={key}
                  className="relative group"
                  onMouseEnter={() => setOpenDropdown(key)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    className="px-4 py-2 font-medium hover:opacity-80 transition-all select-none flex items-center gap-1.5"
                    style={{ color: 'var(--theme-text-dark)' }}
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
                  
                  {/* Dropdown Menu */}
                  <div 
                    className={`absolute left-0 mt-2 w-64 rounded-xl shadow-2xl overflow-hidden transition-all duration-200 ${
                      openDropdown === key 
                        ? 'opacity-100 visible translate-y-0' 
                        : 'opacity-0 invisible -translate-y-2'
                    }`}
                    style={{ 
                      backgroundColor: 'var(--theme-navbar-background)',
                      border: '2px solid var(--theme-border)',
                      boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)'
                    }}
                  >
                    <div className="py-2">
                      {Object.entries(route.dropdown).map(([subKey, subRoute], index) => (
                        <NavLink
                          key={subKey}
                          to={subRoute.to}
                          className="group/item flex items-center gap-3 px-4 py-3 transition-all duration-200 hover:translate-x-1"
                          style={{ 
                            color: 'var(--theme-text-dark)',
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = 'var(--theme-surface)';
                            e.currentTarget.style.borderLeft = '3px solid var(--theme-accent)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = 'transparent';
                            e.currentTarget.style.borderLeft = '3px solid transparent';
                          }}
                        >
                          <span className="text-2xl flex-shrink-0 transition-transform duration-200 group-hover/item:scale-110">
                            {dropdownIcons[subRoute.label] || '•'}
                          </span>
                          <span className="font-medium text-sm">{subRoute.label}</span>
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
                className="px-4 py-2 font-medium hover:opacity-80 transition-opacity select-none"
                style={{ color: 'var(--theme-text-dark)' }}
              >
                {route.label}
              </NavLink>
            );
          })}
        </div>

        {/* Right Section - Theme Switcher, Login & Get Started - Far Right */}
        <div className="flex items-center space-x-4">
          <div className="hidden lg:flex items-center space-x-4">
            <Link 
              to="/login" 
              className="px-5 py-2 font-medium hover:opacity-80 transition-opacity select-none"
              style={{ color: 'var(--theme-text-dark)' }}
            >
              Login
            </Link>
            <Link 
              to="/signup" 
              className="px-6 py-2.5 rounded-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg select-none"
              style={{ 
                backgroundColor: 'var(--theme-primary)', 
                color: 'var(--theme-text-primary)' 
              }}
              onMouseEnter={(e) => e.target.style.backgroundColor = 'var(--theme-primary-hover)'}
              onMouseLeave={(e) => e.target.style.backgroundColor = 'var(--theme-primary)'}
            >
              Get Started
            </Link>
          </div>

          <PublicThemeSwitcher />
          
          {/* Mobile menu button */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg select-none"
            style={{ 
              backgroundColor: 'var(--theme-surface)',
              color: 'var(--theme-text-dark)'
            }}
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
        className={`lg:hidden transition-all duration-300 ease-in-out ${
          isMobileMenuOpen
            ? "max-h-[600px] opacity-100 mt-4"
            : "max-h-0 opacity-0 overflow-hidden"
        }`}
      >
        <div 
          className="rounded-lg p-4 shadow-lg"
          style={{ 
            backgroundColor: 'var(--theme-surface)',
            border: '1px solid var(--theme-border)'
          }}
        >
          <ul className="space-y-2">
            {Object.entries(publicRoutes).map(([key, route]) => {
              // If dropdown has only one item, render as direct link in mobile too
              if (route.dropdown && hasOnlyOneDropdownItem(route.dropdown)) {
                const singleItem = getSingleDropdownItem(route.dropdown);
                return (
                  <li key={key}>
                    <NavLink
                      to={singleItem.to}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `block py-3 px-4 rounded-lg transition-all duration-300 ${
                          isActive
                            ? "font-semibold"
                            : "hover:opacity-80"
                        }`
                      }
                      style={{ color: 'var(--theme-text-dark)' }}
                    >
                      {route.label}
                    </NavLink>
                  </li>
                );
              }

              if (route.dropdown) {
                return (
                  <li key={key}>
                    <button
                      onClick={() => toggleDropdown(key)}
                      className="w-full text-left px-4 py-3 rounded-lg transition-all duration-300 flex items-center justify-between"
                      style={{ 
                        color: 'var(--theme-text-dark)',
                        backgroundColor: openDropdown === key ? 'var(--theme-navbar-background)' : 'transparent'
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
                              className={({ isActive }) =>
                                `flex items-center gap-3 py-2 px-4 rounded-lg transition-all duration-300 ${
                                  isActive
                                    ? "font-semibold"
                                    : "hover:opacity-80"
                                }`
                              }
                              style={{ color: 'var(--theme-text-dark)' }}
                            >
                              <span className="text-xl">{dropdownIcons[subRoute.label] || '•'}</span>
                              <span>{subRoute.label}</span>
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
                    className={({ isActive }) =>
                      `block py-3 px-4 rounded-lg transition-all duration-300 ${
                        isActive
                          ? "font-semibold"
                          : "hover:opacity-80"
                      }`
                    }
                    style={{ 
                      color: 'var(--theme-text-dark)',
                      backgroundColor: key === 'Signup' ? 'var(--theme-primary)' : 'transparent'
                    }}
                  >
                    {route.label}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default PublicNavbar;
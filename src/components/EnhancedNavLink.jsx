import React from 'react';
import { NavLink } from 'react-router-dom';
import { useNavigationLink } from '../hooks/useNavigation';

// Enhanced NavLink component with preloading capabilities
const EnhancedNavLink = ({ 
  to, 
  children, 
  importFn, 
  className = '', 
  activeClassName = '',
  preloadOnHover = true,
  ...props 
}) => {
  const { handleMouseEnter, handleMouseLeave, isPreloaded } = useNavigationLink(
    to, 
    importFn
  );

  const baseClassName = `transition-colors duration-200 ${className}`;
  const preloadClassName = isPreloaded ? 'opacity-100' : 'opacity-90';

  return (
    <NavLink
      to={to}
      className={({ isActive }) => {
        const activeClass = isActive ? activeClassName : '';
        return `${baseClassName} ${preloadClassName} ${activeClass}`;
      }}
      onMouseEnter={preloadOnHover ? handleMouseEnter : undefined}
      onMouseLeave={preloadOnHover ? handleMouseLeave : undefined}
      {...props}
    >
      {children}
      {isPreloaded && (
        <span className="ml-1 text-xs text-green-500" title="Preloaded">
          ⚡
        </span>
      )}
    </NavLink>
  );
};

export default EnhancedNavLink;

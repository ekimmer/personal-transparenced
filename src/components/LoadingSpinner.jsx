import React from 'react';

const LoadingSpinner = ({ 
  size = 'medium', 
  message = 'Loading...', 
  showMessage = true,
  className = '' 
}) => {
  const sizeClasses = {
    small: 'w-4 h-4',
    medium: 'w-8 h-8',
    large: 'w-12 h-12',
    xlarge: 'w-16 h-16'
  };

  const textSizeClasses = {
    small: 'text-sm',
    medium: 'text-base',
    large: 'text-lg',
    xlarge: 'text-xl'
  };

  return (
    <div className={`flex flex-col items-center justify-center min-h-[200px] space-y-4 ${className}`}>
      {/* Spinner */}
      <div className="relative">
        <div 
          className={`${sizeClasses[size]} border-4 border-gray-200 border-t-blue-600 rounded-full animate-spin`}
          role="status"
          aria-label="Loading"
        />
        {/* Pulse effect for better visual feedback */}
        <div 
          className={`absolute inset-0 ${sizeClasses[size]} border-4 border-transparent border-t-blue-300 rounded-full animate-pulse`}
        />
      </div>
      
      {/* Loading message */}
      {showMessage && (
        <div className="text-center">
          <p className={`text-gray-600 font-medium ${textSizeClasses[size]}`}>
            {message}
          </p>
          <div className="flex justify-center mt-2">
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
              <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
              <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Full page loading component for route transitions
export const RouteLoadingSpinner = ({ routeName = 'page' }) => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50">
    <div className="text-center">
      <LoadingSpinner size="large" message={`Loading ${routeName}...`} />
      <p className="mt-4 text-sm text-gray-500">
        Please wait while we prepare your content
      </p>
    </div>
  </div>
);

// Compact loading for inline content
export const InlineLoadingSpinner = ({ message = 'Loading...' }) => (
  <div className="flex items-center justify-center py-8">
    <LoadingSpinner size="medium" message={message} />
  </div>
);

// Skeleton loading for content placeholders
export const SkeletonLoader = ({ lines = 3, className = '' }) => (
  <div className={`animate-pulse ${className}`}>
    {Array.from({ length: lines }).map((_, index) => (
      <div
        key={index}
        className={`h-4 bg-gray-200 rounded mb-3 ${
          index === lines - 1 ? 'w-3/4' : 'w-full'
        }`}
      />
    ))}
  </div>
);

export default LoadingSpinner;

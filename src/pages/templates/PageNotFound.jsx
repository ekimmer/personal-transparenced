import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';

const PageNotFound = ({ userRole, customMessage, showBackButton = true }) => {
  const navigate = useNavigate();
  const location = useLocation();

  // Determine the home route based on user role
  const getHomeRoute = () => {
    if (userRole && userRole !== 'unsigned') {
      return `/${userRole}/dashboard`;
    }
    return '/';
  };

  const getHomeButtonText = () => {
    if (userRole && userRole !== 'unsigned') {
      return `${userRole.charAt(0).toUpperCase() + userRole.slice(1)} Dashboard`;
    }
    return 'Home';
  };

  const handleGoHome = () => {
    navigate(getHomeRoute());
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 select-none">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
        {/* 404 Icon */}
        <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-red-100 mb-6">
          <span className="text-2xl font-bold text-red-600">404</span>
        </div>

        {/* Error Message */}
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Page Not Found
        </h1>
        <p className="text-gray-600 mb-6">
          {customMessage || "Sorry, we couldn't find the page you're looking for. The page might have been moved, deleted, or you entered the wrong URL."}
        </p>

        {/* Current Path Info */}
        <div className="mb-6 p-3 bg-gray-100 rounded-md">
          <p className="text-sm text-gray-700">
            <span className="font-medium">Requested path:</span> {location.pathname}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={handleGoHome}
            className="w-full flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
          >
            <Home className="h-4 w-4 mr-2" />
            Go to {getHomeButtonText()}
          </button>

          {showBackButton && (
            <button
              onClick={handleGoBack}
              className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Go Back
            </button>
          )}
        </div>

        {/* Help Text */}
        <div className="mt-6 text-xs text-gray-500">
          <p>If you believe this is an error, please contact support.</p>
        </div>
      </div>
    </div>
  );
};

export default PageNotFound;

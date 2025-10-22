import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const Notification = ({ 
  title, 
  message, 
  type = 'info', 
  position = 'top-right',
  duration = 5000,
  onClose,
  show = false 
}) => {
  const [isExiting, setIsExiting] = useState(false);

  // Auto-dismiss after duration
  useEffect(() => {
    if (duration > 0 && show) {
      const timer = setTimeout(() => {
        handleClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [duration, show]);

  const handleClose = () => {
    setIsExiting(true);
    setTimeout(() => {
      onClose?.();
    }, 300); // Animation duration
  };

  // Type configurations
  const typeConfig = {
    success: {
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      textColor: 'text-green-800',
      iconColor: 'text-green-600',
      icon: '✓'
    },
    error: {
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
      textColor: 'text-red-800',
      iconColor: 'text-red-600',
      icon: '✕'
    },
    warning: {
      bgColor: 'bg-yellow-50',
      borderColor: 'border-yellow-200',
      textColor: 'text-yellow-800',
      iconColor: 'text-yellow-600',
      icon: '⚠'
    },
    info: {
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      textColor: 'text-blue-800',
      iconColor: 'text-blue-600',
      icon: 'ℹ'
    }
  };

  // Position configurations
  const positionConfig = {
    'top-right': 'fixed top-4 right-4',
    'top-left': 'fixed top-4 left-4',
    'top-center': 'fixed top-4 left-1/2 transform -translate-x-1/2',
    'bottom-right': 'fixed bottom-4 right-4',
    'bottom-left': 'fixed bottom-4 left-4',
    'bottom-center': 'fixed bottom-4 left-1/2 transform -translate-x-1/2'
  };

  const config = typeConfig[type] || typeConfig.info;
  const positionClass = positionConfig[position] || positionConfig['top-right'];

  if (!show) return null;

  return (
    <div 
      className={`
        ${positionClass}
        z-[9999]
        max-w-sm w-full
        ${config.bgColor}
        ${config.borderColor}
        border rounded-lg shadow-lg
        transition-all duration-300 ease-in-out
        ${isExiting ? 'opacity-0 scale-95 translate-y-[-10px]' : 'opacity-100 scale-100 translate-y-0'}
      `}
      role="alert"
      aria-live="polite"
    >
      <div className="p-4">
        <div className="flex items-start">
          {/* Icon */}
          <div className={`flex-shrink-0 w-6 h-6 rounded-full ${config.iconColor} bg-white flex items-center justify-center text-sm font-bold mr-3 mt-0.5`}>
            {config.icon}
          </div>
          
          {/* Content */}
          <div className="flex-1 min-w-0">
            {title && (
              <h4 className={`text-sm font-semibold ${config.textColor} mb-1`}>
                {title}
              </h4>
            )}
            <p className={`text-sm ${config.textColor} ${title ? '' : 'font-medium'}`}>
              {message}
            </p>
          </div>
          
          {/* Close button */}
          <button
            onClick={handleClose}
            className={`
              flex-shrink-0 ml-3 p-1 rounded-md
              ${config.textColor} hover:bg-white/50
              transition-colors duration-200
              focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500
            `}
            aria-label="Close notification"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

// Notification Container Component for managing multiple notifications
export const NotificationContainer = ({ notifications, onRemove }) => {
  return (
    <div className="fixed inset-0 pointer-events-none z-[9998]">
      {notifications.map((notification, index) => (
        <div
          key={notification.id}
          className="pointer-events-auto"
          style={{
            transform: `translateY(${index * 10}px)`,
            zIndex: 9999 + index
          }}
        >
          <Notification
            {...notification}
            onClose={() => onRemove?.(notification.id)}
          />
        </div>
      ))}
    </div>
  );
};

export default Notification;

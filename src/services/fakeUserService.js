/**
 * Fake User Service
 * Provides fake users for development/testing
 * Only active in development mode
 */

// Check if we're in development
const isDevelopment = () => {
  return window.location.hostname === 'localhost' || 
         window.location.hostname === '127.0.0.1' ||
         import.meta.env.DEV;
};

// Fake users for each role
const FAKE_USERS = {
  admin: {
    id: 'fake-admin-1',
    _id: 'fake-admin-1',
    email: 'admin@test.com',
    firstName: 'Alice',
    lastName: 'Admin',
    role: 'admin',
    isEmailVerified: true,
    company: 'Test Company',
    profilePicture: '',
    user_metadata: {
      display_name: 'Alice Admin',
      full_name: 'Alice Admin'
    },
    subscription: {
      plan: 'premium',
      status: 'active'
    },
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  parent: {
    id: 'fake-parent-1',
    _id: 'fake-parent-1',
    email: 'parent@test.com',
    firstName: 'Sarah',
    lastName: 'Parent',
    role: 'parent',
    isEmailVerified: true,
    company: '',
    profilePicture: '',
    user_metadata: {
      display_name: 'Sarah Parent',
      full_name: 'Sarah Parent'
    },
    subscription: {
      plan: 'standard',
      status: 'active'
    },
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  tutor: {
    id: 'fake-tutor-1',
    _id: 'fake-tutor-1',
    email: 'tutor@test.com',
    firstName: 'John',
    lastName: 'Tutor',
    role: 'tutor',
    isEmailVerified: true,
    company: '',
    profilePicture: '',
    user_metadata: {
      display_name: 'John Tutor',
      full_name: 'John Tutor'
    },
    subscription: {
      plan: 'premium',
      status: 'active'
    },
    subjects: ['Math', 'Science'],
    hourly_rate: 75,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  student: {
    id: 'fake-student-1',
    _id: 'fake-student-1',
    email: 'student@test.com',
    firstName: 'Alex',
    lastName: 'Student',
    role: 'student',
    isEmailVerified: true,
    company: '',
    profilePicture: '',
    user_metadata: {
      display_name: 'Alex Student',
      full_name: 'Alex Student'
    },
    subscription: {
      plan: 'free',
      status: 'active'
    },
    grade: '10th',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
};

/**
 * Get fake user by role
 */
export const getFakeUser = (role) => {
  if (!isDevelopment()) {
    return null;
  }
  
  return FAKE_USERS[role] || null;
};

/**
 * Get all available fake users
 */
export const getAllFakeUsers = () => {
  if (!isDevelopment()) {
    return {};
  }
  
  return FAKE_USERS;
};

/**
 * Check if fake user mode is enabled
 */
export const isFakeUserModeEnabled = () => {
  if (!isDevelopment()) {
    return false;
  }
  
  // Check localStorage for fake user preference
  return localStorage.getItem('useFakeUsers') === 'true';
};

/**
 * Enable/disable fake user mode
 */
export const setFakeUserMode = (enabled) => {
  if (!isDevelopment()) {
    return;
  }
  
  if (enabled) {
    localStorage.setItem('useFakeUsers', 'true');
  } else {
    localStorage.removeItem('useFakeUsers');
  }
};

/**
 * Get the currently selected fake user role
 * Checks localStorage for role saved by RoleSwitcher first, then fakeUserRole
 */
export const getCurrentFakeUserRole = (userId = null) => {
  if (!isDevelopment()) {
    return null;
  }
  
  // First check if fake user mode is explicitly enabled
  if (isFakeUserModeEnabled()) {
    return localStorage.getItem('fakeUserRole') || 'admin';
  }
  
  // In development, check for role saved by RoleSwitcher
  // RoleSwitcher uses user?.id || 'local' as the key
  const roleKey = userId || 'local';
  const savedRole = localStorage.getItem(roleKey);
  
  // If we have a saved role and it's a valid fake user role, use it
  if (savedRole && FAKE_USERS[savedRole]) {
    return savedRole;
  }
  
  return null;
};

/**
 * Set the current fake user role
 */
export const setCurrentFakeUserRole = (role) => {
  if (!isDevelopment() || !isFakeUserModeEnabled()) {
    return;
  }
  
  if (FAKE_USERS[role]) {
    localStorage.setItem('fakeUserRole', role);
  }
};

/**
 * Get the current fake user
 * In development, automatically loads fake user if role is saved in localStorage
 */
export const getCurrentFakeUser = (userId = null) => {
  if (!isDevelopment()) {
    return null;
  }
  
  // Get role from localStorage (either from fakeUserRole or RoleSwitcher)
  const role = getCurrentFakeUserRole(userId);
  
  if (role && FAKE_USERS[role]) {
    // Auto-enable fake user mode if we have a saved role
    if (!isFakeUserModeEnabled()) {
      setFakeUserMode(true);
      setCurrentFakeUserRole(role);
    }
    return getFakeUser(role);
  }
  
  return null;
};

/**
 * Initialize fake user mode (call on app start)
 */
export const initializeFakeUserMode = () => {
  if (!isDevelopment()) {
    return;
  }
  
  // Auto-enable fake user mode if API is not available
  // This will be checked in AuthContext
};


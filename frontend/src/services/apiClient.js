/**
 * API Client Service
 * Replaces Supabase client with our custom API
 */
import UserPool from './UserPool.js'

// Get API base URL from environment or default to localhost
const getApiBaseUrl = () => {
  // Check for environment variable first
  if (import.meta.env.VITE_API_URL) {
    return import.meta.env.VITE_API_URL;
  }
  
  // Default to localhost for development
  const isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
  if (isLocalhost) {
    return 'http://localhost:9090';
  }
  
  // In production, use the same origin or configured URL
  return import.meta.env.VITE_API_URL || window.location.origin.replace(/:\d+$/, ':9090');
};

const API_BASE_URL = getApiBaseUrl();

const getStoredOidcToken = () => {
  if (typeof window === 'undefined') return null
  const storages = [window.localStorage, window.sessionStorage]
  for (const storage of storages) {
    try {
      for (let i = 0; i < storage.length; i += 1) {
        const key = storage.key(i)
        if (!key || !key.startsWith('oidc.user:')) continue
        const raw = storage.getItem(key)
        if (!raw) continue
        const parsed = JSON.parse(raw)
        const token = parsed?.id_token || parsed?.access_token
        if (token) return token
      }
    } catch {
      // Ignore storage parse issues and fall back to unauthenticated request.
    }
  }
  return null
}

const getUserPoolIdToken = () => new Promise((resolve) => {
  try {
    const cognitoUser = UserPool.getCurrentUser()
    if (!cognitoUser) {
      resolve(null)
      return
    }
    cognitoUser.getSession((err, session) => {
      if (err || !session?.isValid?.()) {
        resolve(null)
        return
      }
      resolve(session.getIdToken().getJwtToken())
    })
  } catch {
    resolve(null)
  }
})

/**
 * Make an API request with automatic cookie handling
 */
const apiRequest = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const defaultOptions = {
    credentials: 'include', // Important: include cookies for JWT tokens
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  };

  const config = {
    ...defaultOptions,
    ...options,
    headers: {
      ...defaultOptions.headers,
      ...options.headers,
    },
  };

  let token = options.authToken || getStoredOidcToken()
  if (!token) {
    token = await getUserPoolIdToken()
  }
  if (token && !config.headers.Authorization) {
    config.headers.Authorization = `Bearer ${token}`
  }

  try {
    const response = await fetch(url, config);
    
    // Handle non-JSON responses
    const contentType = response.headers.get('content-type');
    const isJson = contentType && contentType.includes('application/json');
    
    let data;
    if (isJson) {
      data = await response.json();
    } else {
      data = await response.text();
    }

    if (!response.ok) {
      const error = new Error(data.error || data.message || `HTTP error! status: ${response.status}`);
      error.status = response.status;
      error.data = data;
      throw error;
    }

    return { data, error: null };
  } catch (error) {
    // Handle connection errors more gracefully
    if (error.message.includes('Failed to fetch') || error.message.includes('ERR_CONNECTION_REFUSED')) {
      console.warn(`API server not reachable at ${url}. Make sure the API server is running.`);
      return {
        data: null,
        error: {
          message: 'API server is not running. Please start the API server (see QUICK_START.md)',
          status: 0,
          connectionError: true,
          data: null
        }
      };
    }
    
    // Don't log 401 errors as they're expected when not logged in
    if (error.status !== 401) {
      console.error(`API request failed [${endpoint}]:`, error);
    }
    
    return { 
      data: null, 
      error: {
        message: error.message || 'Network error',
        status: error.status,
        data: error.data,
        connectionError: false
      }
    };
  }
};

/**
 * Authentication methods
 */
export const auth = {
  /**
   * Sign in with email and password
   */
  async signInWithPassword({ email, password, rememberMe = false }) {
    const { data, error } = await apiRequest('/api/signin', {
      method: 'POST',
      body: JSON.stringify({ email, password, rememberMe }),
    });

    if (error) {
      throw new Error(error.message || 'Sign in failed');
    }

    // Map MongoDB _id to id for compatibility
    const user = data.user ? { ...data.user, id: data.user._id || data.user.id } : null;

    return { user, session: data.session || { user } };
  },

  /**
   * Sign up with email and password
   */
  async signUp({ email, password, fullName, rememberMe = false }) {
    const { data, error } = await apiRequest('/api/signup', {
      method: 'POST',
      body: JSON.stringify({ 
        email, 
        password, 
        firstName: fullName?.split(' ')[0] || fullName,
        lastName: fullName?.split(' ').slice(1).join(' ') || '',
        rememberMe 
      }),
    });

    if (error) {
      throw new Error(error.message || 'Sign up failed');
    }

    // Map MongoDB _id to id for compatibility
    const user = data.user ? { ...data.user, id: data.user._id || data.user.id } : null;

    return { user, session: data.session || { user } };
  },

  /**
   * Sign in with Google OAuth
   */
  async signInWithOAuth({ provider = 'google', options = {} }) {
    // For Google OAuth, we need to handle the OAuth flow
    // The API expects an auth_code after the OAuth redirect
    // This is typically handled by redirecting to the backend
    const redirectUrl = options.redirectTo || 
      (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
        ? 'http://localhost:5173/confirm-email'
        : `${import.meta.env.VITE_APP_URL || window.location.origin}/confirm-email`);

    // Redirect to backend OAuth endpoint
    window.location.href = `${API_BASE_URL}/api/auth/google?redirect_uri=${encodeURIComponent(redirectUrl)}`;
    
    // This won't return, but we include it for API compatibility
    return { data: null, error: null };
  },

  /**
   * Sign out
   */
  async signOut() {
    const { error } = await apiRequest('/api/signout', {
      method: 'POST',
    });

    if (error) {
      throw new Error(error.message || 'Sign out failed');
    }

    return { error: null };
  },

  /**
   * Get current session/user
   */
  async getSession() {
    const { data, error } = await apiRequest('/api/user', {
      method: 'GET',
    });

    if (error) {
      // If connection error, return it so AuthContext can handle it
      if (error.connectionError) {
        return { session: null, user: null, error };
      }
      // If 401, user is not authenticated (this is normal, not an error)
      if (error.status === 401) {
        return { session: null, user: null, error: null };
      }
      // For other errors, return the error object
      return { session: null, user: null, error };
    }

    // Map MongoDB _id to id for compatibility
    const user = data ? { ...data, id: data._id || data.id } : null;

    return { 
      session: { user }, 
      user,
      error: null
    };
  },

  /**
   * Get current user
   */
  async getUser() {
    const { data, error } = await apiRequest('/api/user', {
      method: 'GET',
    });

    if (error) {
      if (error.status === 401) {
        return { user: null };
      }
      throw new Error(error.message || 'Failed to get user');
    }

    // Map MongoDB _id to id for compatibility
    const user = data ? { ...data, id: data._id || data.id } : null;

    return { user };
  },

  /**
   * Update user
   */
  async updateUser(updates) {
    const { data, error } = await apiRequest('/api/user', {
      method: 'PUT',
      body: JSON.stringify(updates),
    });

    if (error) {
      throw new Error(error.message || 'Failed to update user');
    }

    return { user: data };
  },

  /**
   * Request password reset
   */
  async requestPasswordReset({ email }) {
    const { data, error } = await apiRequest('/api/requestPasswordReset', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });

    if (error) {
      throw new Error(error.message || 'Failed to request password reset');
    }

    return data;
  },

  /**
   * Reset password
   */
  async resetPassword({ token, email, password }) {
    const { data, error } = await apiRequest('/api/resetPassword', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ email, password }),
    });

    if (error) {
      throw new Error(error.message || 'Failed to reset password');
    }

    return data;
  },

  /**
   * Verify email
   */
  async verifyEmail({ token }) {
    const { data, error } = await apiRequest('/api/verifyEmail', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });

    if (error) {
      throw new Error(error.message || 'Failed to verify email');
    }

    return data;
  },

  /**
   * Request email verification
   */
  async requestEmailVerification({ email }) {
    const { data, error } = await apiRequest('/api/requestVerifyEmail', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });

    if (error) {
      throw new Error(error.message || 'Failed to request email verification');
    }

    return data;
  },

  /**
   * Refresh token
   */
  async refreshSession() {
    const { data, error } = await apiRequest('/api/token/refresh', {
      method: 'POST',
    });

    if (error) {
      throw new Error(error.message || 'Failed to refresh session');
    }

    return { session: { user: data }, user: data };
  },
};

/**
 * Database operations (for compatibility with existing code)
 * Note: These will need to be implemented as API endpoints
 */
export const db = {
  /**
   * Select from a table
   */
  async select(table, options = {}) {
    // Map to API endpoint - this will need custom endpoints for each table
    const endpoint = `/api/${table}`;
    const queryParams = new URLSearchParams();
    
    if (options.filter) {
      Object.entries(options.filter).forEach(([key, value]) => {
        queryParams.append(key, value);
      });
    }
    
    if (options.limit) {
      queryParams.append('limit', options.limit);
    }
    
    const url = queryParams.toString() ? `${endpoint}?${queryParams}` : endpoint;
    const { data, error } = await apiRequest(url, {
      method: 'GET',
    });

    if (error) {
      return { data: null, error };
    }

    return { data: Array.isArray(data) ? data : [data], error: null };
  },

  /**
   * Insert into a table
   */
  async insert(table, records) {
    const endpoint = `/api/${table}`;
    const { data, error } = await apiRequest(endpoint, {
      method: 'POST',
      body: JSON.stringify(Array.isArray(records) ? records : [records]),
    });

    if (error) {
      return { data: null, error };
    }

    return { data, error: null };
  },

  /**
   * Update a table
   */
  async update(table, updates, filter = {}) {
    const endpoint = `/api/${table}`;
    const queryParams = new URLSearchParams();
    
    Object.entries(filter).forEach(([key, value]) => {
      queryParams.append(key, value);
    });
    
    const url = queryParams.toString() ? `${endpoint}?${queryParams}` : endpoint;
    const { data, error } = await apiRequest(url, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });

    if (error) {
      return { data: null, error };
    }

    return { data, error: null };
  },

  /**
   * Delete from a table
   */
  async delete(table, filter = {}) {
    const endpoint = `/api/${table}`;
    const queryParams = new URLSearchParams();
    
    Object.entries(filter).forEach(([key, value]) => {
      queryParams.append(key, value);
    });
    
    const url = queryParams.toString() ? `${endpoint}?${queryParams}` : endpoint;
    const { data, error } = await apiRequest(url, {
      method: 'DELETE',
    });

    if (error) {
      return { data: null, error };
    }

    return { data, error: null };
  },
};

/**
 * Main API client export
 */
const apiClient = {
  auth,
  db,
  request: apiRequest,
  baseUrl: API_BASE_URL,
};

export default apiClient;


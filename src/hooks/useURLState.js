/**
 * useURLState Hook
 * 
 * Manages application state in the URL query parameters.
 * This enables:
 * - Shareable/bookmarkable URLs
 * - Browser back/forward navigation
 * - Deep linking to specific views
 * - State persistence across page refreshes
 * 
 * @example
 * const [filters, setFilters] = useURLState('filters', { status: 'active' });
 * 
 * @param {string} key - The query parameter key
 * @param {any} defaultValue - Default value if not in URL
 * @param {Object} options - Configuration options
 * @returns {[any, Function]} - [value, setValue] similar to useState
 */

import { useSearchParams, useLocation } from 'react-router-dom';
import { useCallback, useMemo } from 'react';

/**
 * Serialize value to URL string
 */
const serialize = (value) => {
  if (value === null || value === undefined) return null;
  if (typeof value === 'string') return value;
  if (typeof value === 'number' || typeof value === 'boolean') return String(value);
  if (Array.isArray(value)) return value.join(',');
  // For objects, use JSON encoding
  try {
    return encodeURIComponent(JSON.stringify(value));
  } catch (e) {
    console.warn('Failed to serialize value:', e);
    return null;
  }
};

/**
 * Deserialize URL string to value
 */
const deserialize = (str, defaultValue) => {
  if (!str) return defaultValue;
  
  // Try to parse as JSON first (for objects/arrays)
  try {
    const decoded = decodeURIComponent(str);
    const parsed = JSON.parse(decoded);
    return parsed;
  } catch (e) {
    // If not JSON, return as string or try to parse as number/boolean
    if (str === 'true') return true;
    if (str === 'false') return false;
    if (!isNaN(str) && str !== '') return Number(str);
    // If comma-separated, return array
    if (str.includes(',')) return str.split(',').filter(Boolean);
    return str;
  }
};

export const useURLState = (key, defaultValue = null, options = {}) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  
  const {
    replace = true, // Use replace instead of push by default
    serialize: customSerialize = serialize,
    deserialize: customDeserialize = deserialize,
  } = options;

  // Get current value from URL
  const value = useMemo(() => {
    const urlValue = searchParams.get(key);
    return customDeserialize(urlValue, defaultValue);
  }, [key, searchParams, defaultValue, customDeserialize]);

  // Set value in URL
  const setValue = useCallback((newValue) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      const serialized = customSerialize(newValue);
      
      if (serialized === null || serialized === '') {
        next.delete(key);
      } else {
        next.set(key, serialized);
      }
      
      return next;
    }, { replace });
  }, [key, setSearchParams, replace, customSerialize]);

  // Remove from URL
  const remove = useCallback(() => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.delete(key);
      return next;
    }, { replace });
  }, [key, setSearchParams, replace]);

  return [value, setValue, remove];
};

/**
 * useMultipleURLState Hook
 * 
 * Manages multiple URL parameters at once
 * 
 * @example
 * const urlState = useMultipleURLState({
 *   page: 1,
 *   search: '',
 *   status: 'active'
 * });
 * 
 * // Access: urlState.page, urlState.setPage, urlState.search, etc.
 */
export const useMultipleURLState = (defaultValues = {}) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();

  const state = {};
  const setters = {};
  const removers = {};

  Object.keys(defaultValues).forEach((key) => {
    const [value, setValue, remove] = useURLState(key, defaultValues[key]);
    state[key] = value;
    setters[`set${key.charAt(0).toUpperCase() + key.slice(1)}`] = setValue;
    removers[`remove${key.charAt(0).toUpperCase() + key.slice(1)}`] = remove;
  });

  return {
    ...state,
    ...setters,
    ...removers,
    // Helper to clear all
    clearAll: () => {
      setSearchParams({}, { replace: true });
    },
    // Get all current values
    getAll: () => {
      const all = {};
      Object.keys(defaultValues).forEach((key) => {
        all[key] = state[key];
      });
      return all;
    },
  };
};

/**
 * useURLFilters Hook
 * 
 * Specialized hook for managing filter state in URLs
 * Common for admin pages with filters, search, pagination, etc.
 * 
 * @example
 * const filters = useURLFilters({
 *   search: '',
 *   status: 'all',
 *   page: 1,
 *   limit: 20,
 *   sortBy: 'name',
 *   sortOrder: 'asc'
 * });
 */
export const useURLFilters = (defaultFilters = {}) => {
  return useMultipleURLState(defaultFilters);
};

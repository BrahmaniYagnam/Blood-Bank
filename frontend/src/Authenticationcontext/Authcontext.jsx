import { createContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser as loginApi, logoutUser as logoutApi } from '../services/AuthApi';
import {
  getToken,
  getUserData,
  getUserRole,
  removeToken,
  isAuthenticated as checkAuth,
} from '../utils/jwtUtils';

/**
 * Authentication Context
 * Provides global authentication state and methods
 */
export const AuthContext = createContext(null);

/**
 * AuthProvider Component
 * Wraps the app and provides authentication state
 */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  /**
   * Initialize authentication state on mount
   * Check if user has valid token
   */
  useEffect(() => {
    initializeAuth();
  }, []);

  /**
   * Initialize authentication from localStorage
   */
  const initializeAuth = () => {
    try {
      const token = getToken();
      const userData = getUserData();
      const userRole = getUserRole();

      if (token && checkAuth() && userData) {
        setUser(userData);
        setRole(userRole);
        setIsAuthenticated(true);
      } else {
        // Clear invalid data
        removeToken();
        setUser(null);
        setRole(null);
        setIsAuthenticated(false);
      }
    } catch (error) {
      console.error('Auth initialization error:', error);
      removeToken();
    } finally {
      setLoading(false);
    }
  };

  /**
   * Login function
   * @param {Object} credentials - User credentials
   */
  const login = async (credentials) => {
    try {
      const response = await loginApi(credentials);
      
      const { user: userData, role: userRole } = response;

      // Update state
      setUser(userData);
      setRole(userRole);
      setIsAuthenticated(true);

      return { success: true, role: userRole };
    } catch (error) {
      console.error('Login error:', error);
      return {
        success: false,
        message: error.message || 'Login failed. Please try again.',
      };
    }
  };

  /**
   * Logout function
   */
  const logout = async () => {
    try {
      // Call backend logout (optional)
      await logoutApi();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // Clear local state regardless of API call result
      removeToken();
      setUser(null);
      setRole(null);
      setIsAuthenticated(false);
      navigate('/login');
    }
  };

  /**
   * Update user data
   * @param {Object} newUserData - Updated user data
   */
  const updateUser = (newUserData) => {
    setUser(newUserData);
  };

  /**
   * Check if user has specific role
   * @param {string|Array} allowedRoles - Role or array of roles
   * @returns {boolean}
   */
  const hasRole = (allowedRoles) => {
    if (!role) return false;
    
    if (Array.isArray(allowedRoles)) {
      return allowedRoles.includes(role);
    }
    
    return role === allowedRoles;
  };

  // Context value
  const value = {
    user,
    role,
    isAuthenticated,
    loading,
    login,
    logout,
    updateUser,
    hasRole,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
import axios from 'axios';
import { getToken, removeToken, isTokenExpired } from '../utils/jwtUtils';

// Base API URL - Change this to your backend URL
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

/**
 * Create Axios instance with default configuration
 */
const axiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 15000, // 15 seconds timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Request Interceptor
 * Automatically attach JWT token to all requests
 */
axiosInstance.interceptors.request.use(
  (config) => {
    const token = getToken();
    
    // If token exists and is not expired, attach to headers
    if (token && !isTokenExpired(token)) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/**
 * Response Interceptor
 * Handle token expiration and errors globally
 */
axiosInstance.interceptors.response.use(
  (response) => {
    // Return successful response
    return response;
  },
  (error) => {
    // Handle different error scenarios
    if (error.response) {
      const { status } = error.response;
      
      // Token expired or invalid - auto logout
      if (status === 401) {
        removeToken();
        
        // Redirect to login page
        if (window.location.pathname !== '/login') {
          window.location.href = '/login';
        }
        
        return Promise.reject({
          message: 'Session expired. Please login again.',
          status: 401,
        });
      }
      
      // Forbidden - insufficient permissions
      if (status === 403) {
        return Promise.reject({
          message: 'You do not have permission to access this resource.',
          status: 403,
        });
      }
      
      // Server error
      if (status >= 500) {
        return Promise.reject({
          message: 'Server error. Please try again later.',
          status: status,
        });
      }
      
      // Return other errors with message
      return Promise.reject({
        message: error.response.data.message || 'An error occurred',
        status: status,
        data: error.response.data,
      });
    }
    
    // Network error
    if (error.request) {
      return Promise.reject({
        message: 'Network error. Please check your connection.',
        status: 0,
      });
    }
    
    // Other errors
    return Promise.reject({
      message: error.message || 'An unexpected error occurred',
      status: 0,
    });
  }
);

export default axiosInstance;
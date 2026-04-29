import { useContext } from 'react';
import { AuthContext } from './Authcontext';

/**
 * Custom hook to use authentication context
 * Provides easy access to auth state and methods
 * @returns {Object} Authentication context
 */
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
};
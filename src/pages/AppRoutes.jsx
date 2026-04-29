import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../Authenticationcontext/useAthu';
import ProtectedRoute from '../Authenticationcontext/Protectedroute';

// Import pages
import Home from './Home';
import Login from './Login';
import Register from './Register';
import DonorDashboard from '../Dashboard/DonorDashboard';
import BloodBankDashboard from '../Dashboard/BloodBankDashboard';
import HospitalDashboard from '../Dashboard/HospitalDashboard';
import AdminDashboard from '../Dashboard/AdminDashboard';
import Welfare from '../components/Welfare';

/**
 * AppRoutes Component
 * Defines all application routes with authentication and role-based access
 */
const AppRoutes = () => {
  const { isAuthenticated, role } = useAuth();

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route
        path="/login"
        element={isAuthenticated ? <Navigate to={`/dashboard/${role}`} replace /> : <Login />}
      />
      <Route
        path="/register"
        element={isAuthenticated ? <Navigate to={`/dashboard/${role}`} replace /> : <Register />}
      />

      {/* Protected Routes - Donor */}
      <Route
        path="/dashboard/donor"
        element={
          <ProtectedRoute allowedRoles="donor">
            <DonorDashboard />
          </ProtectedRoute>
        }
      />

      {/* Protected Routes - Blood Bank */}
      <Route
        path="/dashboard/bloodbank"
        element={
          <ProtectedRoute allowedRoles="bloodbank">
            <BloodBankDashboard />
          </ProtectedRoute>
        }
      />

      {/* Protected Routes - Hospital */}
      <Route
        path="/dashboard/hospital"
        element={
          <ProtectedRoute allowedRoles="hospital">
            <HospitalDashboard />
          </ProtectedRoute>
        }
      />

      {/* Protected Routes - Admin */}
      <Route
        path="/dashboard/admin"
        element={
          <ProtectedRoute allowedRoles="admin">
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      {/* Generic dashboard redirect based on role */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Navigate to={`/dashboard/${role}`} replace />
          </ProtectedRoute>
        }
      />

      {/* Welfare route (accessible by all authenticated users) */}
      <Route
        path="/welfare"
        element={
          <ProtectedRoute>
            <Welfare />
          </ProtectedRoute>
        }
      />

      {/* Profile route (accessible by all authenticated users) */}
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <div className="min-h-screen bg-slate-50 flex items-center justify-center">
              <div className="bg-white p-8 rounded-xl shadow-md">
                <h1 className="text-2xl font-bold text-slate-900 mb-4">Profile Page</h1>
                <p className="text-slate-600">Profile functionality coming soon...</p>
              </div>
            </div>
          </ProtectedRoute>
        }
      />

      {/* 404 Not Found */}
      <Route
        path="*"
        element={
          <div className="min-h-screen flex items-center justify-center bg-slate-50">
            <div className="text-center">
              <h1 className="text-6xl font-bold text-slate-900 mb-4">404</h1>
              <p className="text-xl text-slate-600 mb-8">Page not found</p>
              <a
                href="/"
                className="px-6 py-3 bg-medical-teal text-white rounded-lg hover:bg-medical-teal/90 transition-colors inline-block"
              >
                Go Home
              </a>
            </div>
          </div>
        }
      />
    </Routes>
  );
};

export default AppRoutes;
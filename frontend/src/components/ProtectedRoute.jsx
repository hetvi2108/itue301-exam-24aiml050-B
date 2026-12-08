import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * ProtectedRoute component that restricts access based on authentication and role
 *
 * @param {object} props
 * @param {React.Component} props.children - The component to render if access is granted
 * @param {string} props.allowedRole - Optional role restriction (e.g., 'doctor')
 */
const ProtectedRoute = ({ children, allowedRole }) => {
  const { token, role } = useAuth();

  // If no token, redirect to login
  if (!token) {
    return <Navigate to="/" replace />;
  }

  // If a specific role is required and user doesn't have it
  if (allowedRole && role !== allowedRole) {
    // Redirect non-doctors trying to access doctor panel to their appointments
    return <Navigate to="/my-appointments" replace />;
  }

  // User is authenticated and has the required role
  return children;
};

export default ProtectedRoute;

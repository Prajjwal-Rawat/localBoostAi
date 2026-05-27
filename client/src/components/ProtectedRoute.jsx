import { Navigate } from 'react-router-dom';
import { getAuthUser, isAuthenticated } from '../services/authService';

export default function ProtectedRoute({ children, role }) {
  if (!isAuthenticated()) {
    return <Navigate to="/?login=true" replace />;
  }

  const user = getAuthUser();
  if (role && user?.role !== role) {
    return <Navigate to={`/dashboard/${user?.role || 'user'}`} replace />;
  }

  return children;
}

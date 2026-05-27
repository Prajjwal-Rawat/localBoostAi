import { Navigate } from 'react-router-dom';
import { getAuthUser, isAuthenticated } from '../services/authService';

export default function PublicRoute({ children }) {
  if (isAuthenticated()) {
    const user = getAuthUser();
    return <Navigate to={`/dashboard/${user?.role || 'user'}`} replace />;
  }

  return children;
}

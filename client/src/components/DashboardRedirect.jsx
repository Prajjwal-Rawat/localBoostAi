import { Navigate } from 'react-router-dom';
import { getAuthUser } from '../services/authService';

export default function DashboardRedirect() {
  const user = getAuthUser();
  return <Navigate to={`/dashboard/${user?.role || 'user'}`} replace />;
}

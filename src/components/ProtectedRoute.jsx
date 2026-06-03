import { Navigate } from 'react-router-dom';
import { isAdmin } from '../lib/auth';
import { useStore } from '../context/StoreContext';
import LoadingPanel from './LoadingPanel';

export default function ProtectedRoute({ children, adminOnly = false, userOnly = false }) {
  const { authReady, user } = useStore();

  if (!authReady) {
    return <LoadingPanel message="Loading your bookstore session..." />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (adminOnly && !isAdmin(user)) {
    return <Navigate to="/store" replace />;
  }

  if (userOnly && isAdmin(user)) {
    return <Navigate to="/admin" replace />;
  }

  return children;
}

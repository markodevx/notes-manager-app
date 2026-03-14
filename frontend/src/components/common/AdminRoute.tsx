import { Navigate } from 'react-router-dom';
import type { ReactNode } from 'react';
import type { CurrentUserResponse } from '../../types/auth';

type AdminRouteProps = {
  user: CurrentUserResponse | null;
  isLoading: boolean;
  children: ReactNode;
};

function AdminRoute({ user, isLoading, children }: AdminRouteProps) {
  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== 'ADMIN') {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
}

export default AdminRoute;
import { Navigate } from 'react-router-dom';
import type { ReactNode } from 'react';
import type { CurrentUserResponse } from '../../types/auth';

type ProtectedRouteProps = {
  user: CurrentUserResponse | null;
  isLoading: boolean;
  children: ReactNode;
};

function ProtectedRoute({ user, isLoading, children }: ProtectedRouteProps) {
  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

export default ProtectedRoute;
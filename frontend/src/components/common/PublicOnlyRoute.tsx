import { Navigate } from 'react-router-dom';
import type { ReactNode } from 'react';
import type { CurrentUserResponse } from '../../types/auth';

type PublicOnlyRouteProps = {
  user: CurrentUserResponse | null;
  isLoading: boolean;
  children: ReactNode;
};

function PublicOnlyRoute({ user, isLoading, children }: PublicOnlyRouteProps) {
  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
}

export default PublicOnlyRoute;
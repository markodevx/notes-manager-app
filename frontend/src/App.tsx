import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import WelcomeContainer from './containers/WelcomeContainer';
import LoginContainer from './containers/LoginContainer';
import RegisterContainer from './containers/RegisterContainer';
import DashboardContainer from './containers/DashboardContainer';
import ProtectedRoute from './components/common/ProtectedRoute';
import PublicOnlyRoute from './components/common/PublicOnlyRoute';
import { authStore } from './store/authStore';
import type { CurrentUserResponse } from './types/auth';
import AdminRoute from './components/common/AdminRoute';
import AdminPanelContainer from './containers/AdminPanelContainer';

function App() {
  const [currentUser, setCurrentUser] = useState<CurrentUserResponse | null>(null);
  const [isBootstrapping, setIsBootstrapping] = useState(true);

  useEffect(() => {
    const bootstrap = async () => {
      try {
        const user = await authStore.loadCurrentUser();
        setCurrentUser(user);
      } finally {
        setIsBootstrapping(false);
      }
    };

    void bootstrap();
  }, []);

  return (
    <BrowserRouter>
    <Routes>
      <Route
        path="/"
        element={
          <PublicOnlyRoute user={currentUser} isLoading={isBootstrapping}>
            <WelcomeContainer />
          </PublicOnlyRoute>
        }
      />

      <Route
        path="/login"
        element={
          <PublicOnlyRoute user={currentUser} isLoading={isBootstrapping}>
            <LoginContainer onLoginSuccess={setCurrentUser} />
          </PublicOnlyRoute>
        }
      />

      <Route
        path="/register"
        element={
          <PublicOnlyRoute user={currentUser} isLoading={isBootstrapping}>
            <RegisterContainer onRegisterSuccess={setCurrentUser} />
          </PublicOnlyRoute>
        }
      />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute user={currentUser} isLoading={isBootstrapping}>
            <DashboardContainer currentUser={currentUser} onLogout={setCurrentUser} />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin"
        element={
          <AdminRoute user={currentUser} isLoading={isBootstrapping}>
            <AdminPanelContainer currentUser={currentUser} />
          </AdminRoute>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    </BrowserRouter>
  );
}

export default App;
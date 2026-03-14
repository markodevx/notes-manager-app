import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AppShell from '../components/layout/AppShell';
import { authStore } from '../store/authStore';
import type { CurrentUserResponse } from '../types/auth';

type LoginContainerProps = {
  onLoginSuccess: (user: CurrentUserResponse) => void;
};

function LoginContainer({ onLoginSuccess }: LoginContainerProps) {
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage('');
    setIsSubmitting(true);

    try {
      const user = await authStore.login({
        username,
        password,
      });

      onLoginSuccess(user);
      navigate('/dashboard');
    } catch (error) {
      console.error(error);
      setErrorMessage('Login failed. Please check your username and password.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AppShell>
      <main className="auth-page">
        <div className="auth-card">
            <div className="auth-card__topbar">
                <Link to="/" className="button button--secondary">
                    Back
                </Link>
            </div>
          <h1 className="auth-card__title">Login</h1>

          <form className="auth-card__form" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="login-username">Username</label>
              <input
                id="login-username"
                className="input"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                autoComplete="username"
              />
            </div>

            <div className="field">
              <label htmlFor="login-password">Password</label>
              <input
                id="login-password"
                className="input"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
              />
            </div>

            {errorMessage && <p className="form-error">{errorMessage}</p>}

            <button className="button button--primary button--full" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Logging in...' : 'Login'}
            </button>
          </form>
        </div>
      </main>
    </AppShell>
  );
}

export default LoginContainer;
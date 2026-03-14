import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AppShell from '../components/layout/AppShell';
import { authStore } from '../store/authStore';
import type { CurrentUserResponse } from '../types/auth';

type RegisterContainerProps = {
  onRegisterSuccess: (user: CurrentUserResponse) => void;
};

function RegisterContainer({ onRegisterSuccess }: RegisterContainerProps) {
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
      const user = await authStore.register({
        username,
        password,
      });

      onRegisterSuccess(user);
      navigate('/dashboard');
    } catch (error) {
      console.error(error);
      setErrorMessage('Registration failed. Please try another username or try again.');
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
          <h1 className="auth-card__title">Register</h1>

          <form className="auth-card__form" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="register-username">Username</label>
              <input
                id="register-username"
                className="input"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                autoComplete="username"
              />
            </div>

            <div className="field">
              <label htmlFor="register-password">Password</label>
              <input
                id="register-password"
                className="input"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="new-password"
              />
            </div>

            {errorMessage && <p className="form-error">{errorMessage}</p>}

            <button className="button button--primary button--full" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Creating account...' : 'Register'}
            </button>
          </form>
        </div>
      </main>
    </AppShell>
  );
}

export default RegisterContainer;
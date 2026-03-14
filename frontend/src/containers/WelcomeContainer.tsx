import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AppShell from '../components/layout/AppShell';
import { authStore } from '../store/authStore';
import type { PublicAppConfigResponse } from '../types/auth';

function WelcomeContainer() {
  const [config, setConfig] = useState<PublicAppConfigResponse | null>(null);

  useEffect(() => {
    const loadConfig = async () => {
      try {
        const data = await authStore.loadPublicConfig();
        setConfig(data);
      } catch (error) {
        console.error('Failed to load public config', error);
      }
    };

    void loadConfig();
  }, []);

  return (
    <AppShell>
      <main className="welcome">
        <motion.div
          className="welcome__content"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <p className="welcome__eyebrow">Personal knowledge base</p>
          <h1 className="welcome__title">
            {config?.welcomeHeading ?? 'Welcome to Notes Manager'}
          </h1>
          <p className="welcome__subtitle">
            {config?.welcomeSubheading ?? 'Register or log in to start saving your ideas'}
          </p>

          <div className="welcome__actions">
            {config?.registrationEnabled !== false && (
              <Link className="button button--primary" to="/register">
                Register
              </Link>
            )}
            <Link className="button button--secondary" to="/login">
              Login
            </Link>
          </div>
        </motion.div>
      </main>
    </AppShell>
  );
}

export default WelcomeContainer;
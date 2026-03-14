import type { ReactNode } from 'react';

type AppShellProps = {
  children: ReactNode;
};

function AppShell({ children }: AppShellProps) {
  return (
    <div className="app-shell">
      <div className="app-shell__inner">{children}</div>
    </div>
  );
}

export default AppShell;
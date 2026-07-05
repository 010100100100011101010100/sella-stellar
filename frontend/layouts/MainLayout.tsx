import { ReactNode } from "react";

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="app-shell">
      <header className="navbar">
        <a href="/" className="logo">Sella</a>
        <nav>
          <a href="/dashboard">Dashboard</a>
          <a href="/marketplace">Marketplace</a>
        </nav>
      </header>
      <main className="content">{children}</main>
      <footer className="footer">
        <p>Built on Stellar &middot; Powered by Soroban</p>
      </footer>
    </div>
  );
}

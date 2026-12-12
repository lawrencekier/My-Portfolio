import { ArrowUp } from 'lucide-react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { SkipLink } from '../../components/ui';
import { PublicHeader } from './PublicHeader';

export function PublicLayout() {
  const location = useLocation();
  return (
    <div id="top" className="public-shell">
      <SkipLink />
      <PublicHeader key={location.pathname + location.hash} />
      <main id="main-content" tabIndex={-1}><Outlet /></main>
      <footer className="site-footer">
        <div className="site-container footer-row">
          <p>Portfolio <span aria-hidden="true">/</span> A space for work and ideas.</p>
          <div className="footer-links">
            {import.meta.env.DEV && <Link to="/admin/dashboard">Local workspace preview</Link>}
            <a href="#top">Back to top <ArrowUp size={14} aria-hidden="true" /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}

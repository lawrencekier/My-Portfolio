import { ArrowLeft, ChevronDown } from 'lucide-react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { SkipLink } from '../../components/ui';
import { ThemeControl } from '../../components/shared/ThemeControl';
import { adminModules } from '../../routes/adminModules';

export function AdminLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const slug = location.pathname.split('/')[2] ?? 'dashboard';
  const current = adminModules.find((module) => module.slug === slug);
  return (
    <div className="admin-shell">
      <SkipLink />
      <aside className="admin-sidebar">
        <Link to="/admin/dashboard" className="brand"><span className="brand__mark" aria-hidden="true">/</span><span>Workspace<span className="brand__dot" aria-hidden="true">.</span></span></Link>
        <p className="eyebrow sidebar-label">Portfolio management</p>
        <nav aria-label="Workspace navigation">{adminModules.map(({ slug: path, title, Icon }) => <NavLink key={path} to={`/admin/${path}`} className={({ isActive }) => `sidebar-link ${isActive ? 'is-active' : ''}`}><Icon size={17} strokeWidth={1.5} aria-hidden="true" /><span>{title}</span></NavLink>)}</nav>
        <div className="sidebar-bottom"><span className="local-badge">Local preview</span><Link to="/" className="quiet-link"><ArrowLeft size={15} aria-hidden="true" />View portfolio</Link></div>
      </aside>
      <div className="admin-main">
        <header className="admin-header"><div className="breadcrumb"><Link to="/admin/dashboard">Workspace</Link><span aria-hidden="true">/</span><span>{current?.title ?? 'Preview'}</span></div><ThemeControl /></header>
        <div className="admin-mobile-navigation"><label htmlFor="workspace-section">Workspace section</label><div><select id="workspace-section" value={current?.slug ?? 'dashboard'} onChange={(event) => navigate(`/admin/${event.target.value}`)}>{adminModules.map(({ slug: path, title }) => <option key={path} value={path}>{title}</option>)}</select><ChevronDown size={16} aria-hidden="true" /></div><Link to="/" className="quiet-link"><ArrowLeft size={15} aria-hidden="true" />Portfolio</Link></div>
        <div className="development-notice"><span className="local-badge">Local development preview</span><p>Authentication and content storage are not connected. This preview cannot save changes.</p></div>
        <main id="main-content" className="admin-content" tabIndex={-1}><Outlet /></main>
      </div>
    </div>
  );
}

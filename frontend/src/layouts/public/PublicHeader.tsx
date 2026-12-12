import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { ThemeControl } from '../../components/shared/ThemeControl';

const navigation = [
  { label: 'Projects', to: '/projects' },
  { label: 'About', to: '/#about' },
  { label: 'Journal', to: '/blog' },
  { label: 'Contact', to: '/#contact' },
];

export function PublicHeader() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <header className="site-header">
      <div className="site-container header-row">
        <Link to="/" className="brand" aria-label="Portfolio home" onClick={() => setOpen(false)}>
          <span className="brand__mark" aria-hidden="true">/</span><span>Portfolio<span className="brand__dot" aria-hidden="true">.</span></span>
        </Link>
        <nav className="desktop-navigation" aria-label="Primary navigation">
          {navigation.map(({ label, to }) => to.includes('#') ? (
            <Link key={label} to={to}>{label}</Link>
          ) : (
            <NavLink key={label} to={to} className={({ isActive }) => isActive ? 'is-active' : ''}>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="header-actions">
          <ThemeControl />
          <button ref={menuButton} type="button" className="icon-button mobile-menu-button"
            aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-navigation"
            onClick={() => setOpen(!open)}>
            {open ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <nav id="mobile-navigation" className={`mobile-navigation ${open ? 'is-open' : ''}`} aria-label="Mobile navigation">
        {navigation.map(({ label, to }) => <Link key={label} to={to} onClick={() => setOpen(false)}>{label}</Link>)}
      </nav>
    </header>
  );
}

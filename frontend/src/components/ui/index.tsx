import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { LinkProps } from 'react-router-dom';

export function ActionLink({ children, className = '', variant = 'solid', ...props }: LinkProps & {
  children: ReactNode;
  variant?: 'solid' | 'outline';
}) {
  return <Link className={`button button--${variant} ${className}`} {...props}>{children}<ArrowUpRight size={17} aria-hidden="true" /></Link>;
}

export function EmptyState({ Icon, title, children }: { Icon: LucideIcon; title: string; children: ReactNode }) {
  return (
    <div className="empty-state">
      <span className="empty-state__icon"><Icon size={25} strokeWidth={1.35} aria-hidden="true" /></span>
      <h2>{title}</h2>
      <p>{children}</p>
    </div>
  );
}

export function PageHeading({ eyebrow, title, children }: { eyebrow: string; title: string; children: ReactNode }) {
  return <header className="page-heading"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="page-heading__intro">{children}</p></header>;
}

export function SkipLink() {
  return <a className="skip-link" href="#main-content">Skip to content</a>;
}

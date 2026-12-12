import { ActionLink } from '../components/ui';
import { usePageTitle } from '../components/RouteEffects';

export function NotFoundPage() {
  usePageTitle('Page not found · Portfolio');
  return (
    <section className="site-container not-found-page">
      <p className="eyebrow">404 / Page not found</p>
      <p className="not-found-page__number" aria-hidden="true">404</p>
      <h1>A little off the map.</h1>
      <p>This page is unavailable or the address has changed.</p>
      <ActionLink to="/">Back to home</ActionLink>
    </section>
  );
}

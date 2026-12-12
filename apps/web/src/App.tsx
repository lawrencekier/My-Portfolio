import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { RouteEffects } from './components/RouteEffects';
import { PublicLayout } from './layouts/PublicLayout';
import { HomePage } from './pages/HomePage';
import { CollectionPage } from './pages/CollectionPage';
import { NotFoundPage } from './pages/NotFoundPage';

// Vite removes this branch and its lazy import from production builds.
// This is a development preview, not an authentication/access-control mechanism.
const AdminRoutes = import.meta.env.DEV ? lazy(() => import('./admin/AdminRoutes')) : null;

export function App() {
  return (
    <>
      <RouteEffects />
      <Routes>
        <Route element={<PublicLayout />}>
          <Route index element={<HomePage />} />
          <Route path="projects" element={<CollectionPage kind="projects" />} />
          <Route path="blog" element={<CollectionPage kind="blog" />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
        {AdminRoutes && <Route path="admin/*" element={<Suspense fallback={<main className="site-container page-loading" role="status">Opening workspace…</main>}><AdminRoutes /></Suspense>} />}
      </Routes>
    </>
  );
}

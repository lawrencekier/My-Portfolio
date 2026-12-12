import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { RouteEffects } from '../routes/RouteEffects';
import { PublicLayout } from '../layouts/public/PublicLayout';
import { HomePage } from '../features/portfolio/pages/HomePage';
import { ProjectsPage } from '../features/projects/pages/ProjectsPage';
import { BlogPage } from '../features/blog/pages/BlogPage';
import { NotFoundPage } from '../components/shared/NotFoundPage';

// Vite removes this branch and its lazy import from production builds.
// This is a development preview, not an authentication/access-control mechanism.
const AdminRoutes = import.meta.env.DEV ? lazy(() => import('../routes/AdminRoutes')) : null;

export function App() {
  return (
    <>
      <RouteEffects />
      <Routes>
        <Route element={<PublicLayout />}>
          <Route index element={<HomePage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="blog" element={<BlogPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
        {AdminRoutes && <Route path="admin/*" element={<Suspense fallback={<main className="site-container page-loading" role="status">Opening workspace…</main>}><AdminRoutes /></Suspense>} />}
      </Routes>
    </>
  );
}

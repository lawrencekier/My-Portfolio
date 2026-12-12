import { BookOpen, FolderKanban } from 'lucide-react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { AdminLayout } from '../layouts/admin/AdminLayout';
import { DashboardPage } from '../features/dashboard/pages/DashboardPage';
import { AccountPreviewPage } from '../features/auth/pages/AccountPreviewPage';
import { ModulePreviewPage } from '../components/shared/ModulePreviewPage';
import { adminModules } from './adminModules';

export default function AdminRoutes() {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="login" element={<AccountPreviewPage />} />
        <Route path="mfa" element={<AccountPreviewPage />} />
        {adminModules.filter(({ slug }) => slug !== 'dashboard').map(({ slug, title, description, Icon }) => <Route key={slug} path={slug} element={<ModulePreviewPage title={title} description={description} Icon={Icon} />} />)}
        {['projects/new', 'projects/:id/edit', 'projects/:id/preview'].map((path) => <Route key={path} path={path} element={<ModulePreviewPage title="Project workspace" description="Private drafts, validation and publication controls will be connected in the project CMS phase." Icon={FolderKanban} />} />)}
        {['blog/new', 'blog/:id/edit', 'blog/:id/preview'].map((path) => <Route key={path} path={path} element={<ModulePreviewPage title="Article workspace" description="Article editing and publishing will be connected in the remaining CMS phase." Icon={BookOpen} />} />)}
        <Route path="*" element={<ModulePreviewPage title="Page unavailable" description="This workspace page does not exist. Choose a section from the navigation." Icon={FolderKanban} />} />
      </Route>
    </Routes>
  );
}

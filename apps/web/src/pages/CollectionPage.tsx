import { BookOpen, FolderOpen } from 'lucide-react';
import { ActionLink, EmptyState, PageHeading } from '../components/ui';
import { usePageTitle } from '../components/RouteEffects';

export function CollectionPage({ kind }: { kind: 'projects' | 'blog' }) {
  const projects = kind === 'projects';
  usePageTitle(`${projects ? 'Projects' : 'Journal'} · Portfolio`);
  return (
    <div className="site-container collection-page section-enter">
      <PageHeading eyebrow={projects ? 'Work / Projects' : 'Ideas / Journal'} title={projects ? 'Selected projects.' : 'Notes & perspectives.'}>
        {projects ? 'A place for the work, the thinking behind it, and the details that matter.' : 'A space for articles, lessons, and ideas worth sharing.'}
      </PageHeading>
      <EmptyState Icon={projects ? FolderOpen : BookOpen} title={projects ? 'No projects published yet.' : 'No articles published yet.'}>
        {projects ? 'Published projects will appear here. There is nothing to browse just yet.' : 'Published articles will appear here when they are ready.'}
      </EmptyState>
      <ActionLink variant="outline" to="/">Back to home</ActionLink>
    </div>
  );
}

import { FolderOpen } from 'lucide-react';
import { CollectionPage } from '../../../components/shared/CollectionPage';
import { usePageTitle } from '../../../hooks/usePageTitle';

export function ProjectsPage() {
  usePageTitle('Projects · Portfolio');
  return <CollectionPage
    eyebrow="Work / Projects"
    title="Selected projects."
    introduction="A place for the work, the thinking behind it, and the details that matter."
    Icon={FolderOpen}
    emptyTitle="No projects published yet."
    emptyDescription="Published projects will appear here. There is nothing to browse just yet."
  />;
}

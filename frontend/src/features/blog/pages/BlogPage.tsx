import { BookOpen } from 'lucide-react';
import { CollectionPage } from '../../../components/shared/CollectionPage';
import { usePageTitle } from '../../../hooks/usePageTitle';

export function BlogPage() {
  usePageTitle('Journal · Portfolio');
  return <CollectionPage
    eyebrow="Ideas / Journal"
    title="Notes & perspectives."
    introduction="A space for articles, lessons, and ideas worth sharing."
    Icon={BookOpen}
    emptyTitle="No articles published yet."
    emptyDescription="Published articles will appear here when they are ready."
  />;
}

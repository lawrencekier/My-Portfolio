import type { LucideIcon } from 'lucide-react';
import { ActionLink, EmptyState, PageHeading } from '../ui';

export function CollectionPage({ eyebrow, title, introduction, Icon, emptyTitle, emptyDescription }: {
  eyebrow: string;
  title: string;
  introduction: string;
  Icon: LucideIcon;
  emptyTitle: string;
  emptyDescription: string;
}) {
  return (
    <div className="site-container collection-page section-enter">
      <PageHeading eyebrow={eyebrow} title={title}>
        {introduction}
      </PageHeading>
      <EmptyState Icon={Icon} title={emptyTitle}>
        {emptyDescription}
      </EmptyState>
      <ActionLink variant="outline" to="/">Back to home</ActionLink>
    </div>
  );
}

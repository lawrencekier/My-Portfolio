import type { LucideIcon } from 'lucide-react';
import { EmptyState, PageHeading } from '../ui';
import { usePageTitle } from '../../hooks/usePageTitle';

export function ModulePreviewPage({ title, description, Icon }: {
  title: string;
  description: string;
  Icon: LucideIcon;
}) {
  usePageTitle(`${title} · Local workspace`);
  return <><PageHeading eyebrow="Workspace / Layout preview" title={title}>{description}</PageHeading><div className="admin-panel"><EmptyState Icon={Icon} title="Ready for a secure connection.">This is a layout preview. Editing becomes available after authentication and storage are connected.</EmptyState></div></>;
}

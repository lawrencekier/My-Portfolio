import { ArrowUpRight, FolderKanban, ShieldCheck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EmptyState, PageHeading } from '../components/ui';
import { usePageTitle } from '../components/RouteEffects';
import { ServiceStatus } from './ServiceStatus';

export function DashboardPage() {
  usePageTitle('Overview · Local workspace');
  return (
    <>
      <PageHeading eyebrow="Your workspace" title="Room for your next chapter.">A focused space for the work and ideas you choose to share.</PageHeading>
      <section className="admin-panel" aria-labelledby="connection-heading"><div className="panel-heading"><h2 id="connection-heading">Local connection</h2><span className="eyebrow">Live check</span></div><ServiceStatus /></section>
      <div className="dashboard-grid">
        <section className="admin-panel dashboard-content-panel"><FolderKanban size={25} strokeWidth={1.3} aria-hidden="true" /><h2>A home for your work.</h2><p>Explore the workspace layout. Project editing and publishing will become available after owner authentication and content storage are connected.</p><Link className="quiet-link" to="/admin/projects">Open projects preview <ArrowUpRight size={16} aria-hidden="true" /></Link></section>
        <section className="admin-panel"><div className="panel-heading"><h2>Before publishing</h2><ShieldCheck size={19} strokeWidth={1.4} aria-hidden="true" /></div><dl className="readiness-list"><div><dt>Owner authentication</dt><dd>Not connected</dd></div><div><dt>Content storage</dt><dd>Not connected</dd></div><div><dt>Publishing</dt><dd>Not connected</dd></div></dl><p className="panel-footnote">No portfolio data is stored in this layout preview.</p></section>
      </div>
    </>
  );
}

export function ModulePreviewPage({ title, description, Icon }: { title: string; description: string; Icon: LucideIcon }) {
  usePageTitle(`${title} · Local workspace`);
  return <><PageHeading eyebrow="Workspace / Layout preview" title={title}>{description}</PageHeading><div className="admin-panel"><EmptyState Icon={Icon} title="Ready for a secure connection.">This is a layout preview. Editing becomes available after authentication and storage are connected.</EmptyState></div></>;
}

export function AccountPreviewPage() {
  return <ModulePreviewPage title="Account & security" Icon={ShieldCheck} description="Owner-only sign-in and authenticator verification will be connected before this workspace can manage real content." />;
}

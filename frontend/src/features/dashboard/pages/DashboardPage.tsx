import { ArrowUpRight, FolderKanban, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeading } from '../../../components/ui';
import { usePageTitle } from '../../../hooks/usePageTitle';
import { ServiceStatus } from '../components/ServiceStatus';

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

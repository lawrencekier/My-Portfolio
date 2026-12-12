import { RefreshCw } from 'lucide-react';
import { useServiceHealth } from '../hooks/useServiceHealth';

export function ServiceStatus() {
  const { status, retry } = useServiceHealth();

  const label = status === 'ready' ? 'API reachable' : status === 'checking' ? 'Checking API…' : 'API unavailable';
  return (
    <div className="service-status">
      <div role="status" aria-live="polite"><div className="service-status__label"><span className={`service-dot service-dot--${status}`} aria-hidden="true" />{label}</div><p>Process liveness only. Content storage is not connected.</p></div>
      <button type="button" className="icon-button" aria-label="Check API connection again" onClick={retry}><RefreshCw size={16} aria-hidden="true" /></button>
    </div>
  );
}

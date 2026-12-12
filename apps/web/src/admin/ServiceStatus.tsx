import { useEffect, useReducer, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { healthResponseSchema } from '@portfolio/shared';

export function ServiceStatus() {
  const [status, setStatus] = useState<'checking' | 'ready' | 'unavailable'>('checking');
  const [attempt, retry] = useReducer((value: number) => value + 1, 0);
  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    const timeout = setTimeout(() => controller.abort(), 5000);
    async function check() {
      try {
        const response = await fetch('/api/health', { signal: controller.signal, cache: 'no-store' });
        if (!response.ok) throw new Error('Health check failed.');
        healthResponseSchema.parse(await response.json());
        if (active) setStatus('ready');
      } catch {
        if (active) setStatus('unavailable');
      } finally {
        clearTimeout(timeout);
      }
    }
    void check();
    return () => { active = false; clearTimeout(timeout); controller.abort(); };
  }, [attempt]);

  const label = status === 'ready' ? 'API reachable' : status === 'checking' ? 'Checking API…' : 'API unavailable';
  return (
    <div className="service-status">
      <div role="status" aria-live="polite"><div className="service-status__label"><span className={`service-dot service-dot--${status}`} aria-hidden="true" />{label}</div><p>Process liveness only. Content storage is not connected.</p></div>
      <button type="button" className="icon-button" aria-label="Check API connection again" onClick={() => { setStatus('checking'); retry(); }}><RefreshCw size={16} aria-hidden="true" /></button>
    </div>
  );
}

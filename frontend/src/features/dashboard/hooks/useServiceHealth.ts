import { useEffect, useReducer, useState } from 'react';
import { checkServiceHealth } from '../services/healthService';

export function useServiceHealth() {
  const [status, setStatus] = useState<'checking' | 'ready' | 'unavailable'>('checking');
  const [attempt, nextAttempt] = useReducer((value: number) => value + 1, 0);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    const timeout = setTimeout(() => controller.abort(), 5000);
    async function check() {
      try {
        await checkServiceHealth(controller.signal);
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

  function retry() {
    setStatus('checking');
    nextAttempt();
  }

  return { status, retry };
}

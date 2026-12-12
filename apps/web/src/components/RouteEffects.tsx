import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

export function RouteEffects() {
  const { pathname, hash } = useLocation();
  const previous = useRef<string | undefined>(undefined);
  useEffect(() => {
    const current = pathname + hash;
    if (previous.current === current) return;
    const initial = previous.current === undefined;
    previous.current = current;
    if (initial && !hash) return;
    const frame = requestAnimationFrame(() => {
      const anchor = hash ? document.getElementById(hash.slice(1)) : null;
      if (anchor) {
        anchor.scrollIntoView();
        anchor.focus({ preventScroll: true });
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' });
        document.getElementById('main-content')?.focus({ preventScroll: true });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);
  return null;
}

export function usePageTitle(title: string) {
  useEffect(() => { document.title = title; }, [title]);
}

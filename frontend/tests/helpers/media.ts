import { vi } from 'vitest';

export function mockColorScheme(initialDark = false) {
  let dark = initialDark;
  const listeners = new Set<() => void>();
  vi.stubGlobal('matchMedia', vi.fn((query: string) => ({
    media: query,
    get matches() { return query === '(prefers-color-scheme: dark)' && dark; },
    onchange: null,
    addEventListener: (_event: string, listener: () => void) => listeners.add(listener),
    removeEventListener: (_event: string, listener: () => void) => listeners.delete(listener),
    addListener: (listener: () => void) => listeners.add(listener),
    removeListener: (listener: () => void) => listeners.delete(listener),
    dispatchEvent: () => true,
  })));
  return { setDark(value: boolean) { dark = value; listeners.forEach((listener) => listener()); } };
}

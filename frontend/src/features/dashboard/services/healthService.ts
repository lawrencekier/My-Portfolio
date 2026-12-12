import { healthResponseSchema } from '@portfolio/shared';

export async function checkServiceHealth(signal: AbortSignal) {
  const response = await fetch('/api/health', { signal, cache: 'no-store' });
  if (!response.ok) throw new Error('Health check failed.');
  return healthResponseSchema.parse(await response.json());
}

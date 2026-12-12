import { loadEnvFile } from 'node:process';
import { fileURLToPath } from 'node:url';

try {
  loadEnvFile(fileURLToPath(new URL('../../../.env', import.meta.url)));
} catch (error) {
  if (!(error instanceof Error) || !('code' in error) || error.code !== 'ENOENT') throw error;
}

const port = Number(process.env.API_PORT ?? 4000);
if (!Number.isInteger(port) || port < 1024 || port > 65535) {
  throw new Error('API_PORT must be an integer between 1024 and 65535.');
}

// Phase 1 is a local foundation. Public binding is a later deployment decision.
export const config = { port, host: '127.0.0.1' } as const;

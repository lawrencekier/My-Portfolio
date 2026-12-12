import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const root = fileURLToPath(new URL('./', import.meta.url));
  const env = loadEnv(mode, root, 'API_');
  const target = env.API_PROXY_TARGET ?? 'http://127.0.0.1:4000';
  const url = new URL(target);
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
    throw new Error('API_PROXY_TARGET must be an HTTP(S) origin without credentials, a path, query or fragment.');
  }
  return {
    plugins: [react(), tailwindcss()],
    server: { proxy: { '/api': target } },
    build: { sourcemap: false },
  };
});

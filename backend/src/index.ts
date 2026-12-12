import { createApp } from './app.js';
import { config } from './config/env.js';

const server = createApp().listen(config.port, config.host, () => {
  console.info(`Portfolio API: http://${config.host}:${config.port}/api/health`);
});

server.on('error', (error) => {
  console.error(`API could not start: ${error.message}`);
  process.exitCode = 1;
});

for (const signal of ['SIGINT', 'SIGTERM'] as const) {
  process.once(signal, () => server.close(() => process.exit(0)));
}

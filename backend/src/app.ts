import express from 'express';
import helmet from 'helmet';
import { healthRouter } from './modules/health/health.routes.js';
import { notFound } from './middleware/notFound.js';

export function createApp() {
  const app = express();
  app.disable('x-powered-by');
  app.use(helmet());

  app.use('/api/health', healthRouter);
  app.use(notFound);

  return app;
}

import express from 'express';
import helmet from 'helmet';
import { healthResponseSchema } from '@portfolio/shared';

export function createApp() {
  const app = express();
  app.disable('x-powered-by');
  app.use(helmet());

  // Liveness only. Database readiness and authenticated routes belong to Phase 2.
  app.get('/api/health', (_request, response) => {
    response.set('Cache-Control', 'no-store');
    response.json(healthResponseSchema.parse({ status: 'ok', service: 'portfolio-api' }));
  });

  app.use((_request, response) => {
    response.status(404).json({ error: 'Not found' });
  });

  return app;
}

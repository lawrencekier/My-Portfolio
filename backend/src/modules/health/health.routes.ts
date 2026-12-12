import { Router } from 'express';
import { healthResponseSchema } from '@portfolio/shared';

export const healthRouter = Router();

// Liveness only. Database readiness and authenticated routes belong to Phase 2.
healthRouter.get('/', (_request, response) => {
  response.set('Cache-Control', 'no-store');
  response.json(healthResponseSchema.parse({ status: 'ok', service: 'portfolio-api' }));
});

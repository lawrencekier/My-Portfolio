import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { healthResponseSchema } from '@portfolio/shared';
import { createApp } from '../src/app.js';

describe('local API foundation', () => {
  const app = createApp();
  it('reports process liveness without claiming database readiness', async () => {
    const response = await request(app).get('/api/health').expect(200);
    expect(healthResponseSchema.parse(response.body)).toEqual({ status: 'ok', service: 'portfolio-api' });
    expect(response.headers['cache-control']).toBe('no-store');
  });
  it('sets security headers and does not disclose Express', async () => {
    const response = await request(app).get('/api/health');
    expect(response.headers['x-content-type-options']).toBe('nosniff');
    expect(response.headers['x-frame-options']).toBe('SAMEORIGIN');
    expect(response.headers['x-powered-by']).toBeUndefined();
    expect(response.headers['access-control-allow-origin']).toBeUndefined();
  });
  it.each(['/api/admin/projects', '/api/messages', '/api/not-found'])('has no unfinished data endpoint at %s', async (path) => {
    const response = await request(app).get(path).expect(404);
    expect(response.body).toEqual({ error: 'Not found' });
  });
  it('does not accept health mutations', async () => {
    await request(app).post('/api/health').send({ status: 'ok' }).expect(404);
  });
});

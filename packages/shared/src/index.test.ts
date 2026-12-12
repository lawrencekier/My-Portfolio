import { describe, expect, it } from 'vitest';
import { healthResponseSchema, themePreferenceSchema } from './index.js';

describe('shared boundary contracts', () => {
  it.each(['light', 'dark', 'system'])('accepts the %s theme preference', (value) => {
    expect(themePreferenceSchema.parse(value)).toBe(value);
  });
  it.each(['auto', '', null, 1])('rejects unsupported stored theme values: %s', (value) => {
    expect(themePreferenceSchema.safeParse(value).success).toBe(false);
  });
  it('accepts only the expected process-liveness response', () => {
    expect(healthResponseSchema.safeParse({ status: 'ok', service: 'portfolio-api' }).success).toBe(true);
    expect(healthResponseSchema.safeParse({ status: 'ready', service: 'database' }).success).toBe(false);
    expect(healthResponseSchema.safeParse({ status: 'ok' }).success).toBe(false);
  });
});

import { z } from 'zod';

export const themePreferenceSchema = z.enum(['system', 'light', 'dark']);
export type ThemePreference = z.infer<typeof themePreferenceSchema>;
export type ResolvedTheme = Exclude<ThemePreference, 'system'>;

export const healthResponseSchema = z.object({
  status: z.literal('ok'),
  service: z.literal('portfolio-api'),
});
export type HealthResponse = z.infer<typeof healthResponseSchema>;

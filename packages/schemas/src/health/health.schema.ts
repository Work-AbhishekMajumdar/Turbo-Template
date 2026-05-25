import { z } from 'zod';
import { APIResponseSchema } from '../common/api-response.schema';

export const healthDataSchema = z.object({
  status: z.enum(['ok', 'degraded']),
});

export const healthResponseSchema = APIResponseSchema(healthDataSchema);

export type HealthData = z.infer<typeof healthDataSchema>;
export type HealthResponse = z.infer<typeof healthResponseSchema>;

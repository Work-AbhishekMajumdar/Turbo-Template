import { z } from 'zod';
import { APIResponseSchema } from '../common/api-response.schema';

export const logoutDataSchema = z.object({
  loggedOut: z.boolean(),
});

export const logoutResponseSchema = APIResponseSchema(logoutDataSchema);

export type LogoutData = z.infer<typeof logoutDataSchema>;
export type LogoutResponse = z.infer<typeof logoutResponseSchema>;

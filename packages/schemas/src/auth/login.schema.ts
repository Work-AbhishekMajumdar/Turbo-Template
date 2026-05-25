import { z } from 'zod';
import { APIResponseSchema } from '../common/api-response.schema';

const authUserSchema = z.object({
  id: z.uuid(),
  name: z.string(),
  phoneNumber: z.string().nullable(),
  isVerified: z.boolean(),
  role: z.enum(['ADMIN', 'USER', 'MANAGER']),
});

export const loginRequestSchema = z.object({
  phoneNumber: z
    .string()
    .trim()
    .regex(/^\+?[1-9]\d{7,14}$/, {
      error: 'phoneNumber must be a valid international phone number',
    }),
  password: z.string().min(8).max(128),
});

export const loginDataSchema = z.object({
  user: authUserSchema,
  accessToken: z.string(),
  refreshToken: z.string(),
});

export const loginResponseSchema = APIResponseSchema(loginDataSchema);

export type LoginRequest = z.infer<typeof loginRequestSchema>;
export type LoginData = z.infer<typeof loginDataSchema>;
export type LoginResponse = z.infer<typeof loginResponseSchema>;

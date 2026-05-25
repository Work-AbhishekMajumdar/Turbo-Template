import { z } from 'zod';
import { APIResponseSchema } from '../common/api-response.schema';

export const signUpRequestSchema = z.object({
  name: z.string().trim().min(2).max(80),
  phoneNumber: z
    .string()
    .trim()
    .regex(/^\+?[1-9]\d{7,14}$/, {
      error: 'phoneNumber must be a valid international phone number',
    }),
  password: z.string().min(8).max(128),
});

export const signUpDataSchema = z.object({
  user: z.object({
    id: z.uuid(),
    name: z.string(),
    phoneNumber: z.string().nullable(),
    isVerified: z.boolean(),
  }),
});

export const signUpResponseSchema = APIResponseSchema(signUpDataSchema);

export type SignUpRequest = z.infer<typeof signUpRequestSchema>;
export type SignUpData = z.infer<typeof signUpDataSchema>;
export type SignUpResponse = z.infer<typeof signUpResponseSchema>;

import { z } from 'zod';

export const API_RESPONSE_MESSAGE = {
  SUCCESS: 'SUCCESS',
  FAILED: 'FAILED',
} as const;

export const APIResponseMessageSchema = z.enum([
  API_RESPONSE_MESSAGE.SUCCESS,
  API_RESPONSE_MESSAGE.FAILED,
]);

export const APIResponseSchema = <T extends z.ZodTypeAny>(schema: T) =>
  z.object({
    success: z.boolean(),
    data: schema,
    message: APIResponseMessageSchema,
    timestamp: z.iso.datetime(),
  });

export type APIResponse<T> = z.infer<
  ReturnType<typeof APIResponseSchema<z.ZodType<T>>>
>;

export function validateResponse<TSchema extends z.ZodTypeAny>(
  schema: TSchema,
  data: z.infer<TSchema>,
  message: APIResponseMessage = API_RESPONSE_MESSAGE.SUCCESS,
): APIResponse<z.infer<TSchema>> {
  const response = {
    success: true,
    data,
    message,
    timestamp: new Date().toISOString(),
  };

  return APIResponseSchema(schema).parse(response) as APIResponse<
    z.infer<TSchema>
  >;
}

export type APIResponseMessage = z.infer<typeof APIResponseMessageSchema>;

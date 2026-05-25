import { z } from "zod";
import { APIResponseSchema } from "../common/api-response.schema";

export const profileDataSchema = z.object({
  user: z.object({
    id: z.uuid(),
    name: z.string(),
    email: z.email().nullable(),
    phoneNumber: z.string().nullable(),
    avatar: z.string().nullable(),
    isVerified: z.boolean(),
    role: z.enum(["ADMIN", "USER", "MANAGER"]),
    source: z.enum(["WEBSITE"]),
    createdAt: z.iso.datetime(),
    updatedAt: z.iso.datetime(),
  }),
});

export const profileResponseSchema = APIResponseSchema(profileDataSchema);

export type ProfileData = z.infer<typeof profileDataSchema>;
export type ProfileResponse = z.infer<typeof profileResponseSchema>;

import { z } from "zod";

export const setUserRoleSchema = z.object({
  role: z.enum(["user", "admin"]),
});

export type SetUserRoleFormData = z.infer<typeof setUserRoleSchema>;

import { z } from "zod";
import { UserRoleEnum } from "../../../types/user/user.type";

export const setUserRoleSchema = z.object({
  role: z.enum(UserRoleEnum),
});

export type SetUserRoleFormData = z.infer<typeof setUserRoleSchema>;

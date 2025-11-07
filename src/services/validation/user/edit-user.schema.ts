import { z } from "zod";

export const editUserSchema = z.object({
  login: z
    .string()
    .min(3, { message: "Login must be at least 3 characters" })
    .max(50, { message: "Login must be at most 50 characters" })
    .optional(),
  email: z
    .email({ message: "Invalid email address" })
    .max(100, { message: "Email must be at most 100 characters" })
    .optional(),
});

export type EditUserFormData = z.infer<typeof editUserSchema>;

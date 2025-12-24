import { z } from "zod";

export const editPasswordSchema = z
  .object({
    oldPassword: z.string().optional(),
    password: z
      .string()
      .min(6, { message: "Password must be at least 6 characters" })
      .max(100, { message: "Password must be at most 100 characters" }),

    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });
export type EditPasswordFormData = z.infer<typeof editPasswordSchema>;

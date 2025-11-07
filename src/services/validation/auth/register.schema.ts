import { z } from "zod";

export const registerSchema = z
  .object({
    login: z
      .string()
      .min(3, { message: "Login must be at least 3 characters" })
      .max(50, { message: "Login must be at most 50 characters" }),
    email: z
      .email({ message: "Invalid email address" })
      .max(100, { message: "Email must be at most 100 characters" }),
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
export type RegisterFormData = z.infer<typeof registerSchema>;

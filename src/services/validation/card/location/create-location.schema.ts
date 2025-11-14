import { z } from "zod";

export const createLocationSchema = z.object({
  name: z
    .string()
    .min(1, { message: "Name must be at least 3 characters" })
    .max(255, { message: "Name must be at most 255 characters" }),
  type: z
    .string()
    .max(100, { message: "Type must be at most 100 characters" })
    .transform((val) => (val.trim() === "" ? undefined : val))
    .optional(),
  dimension: z
    .string()
    .max(100, { message: "Dimension must be at most 100 characters" })
    .transform((val) => (val.trim() === "" ? undefined : val))
    .optional(),
});

export type CreateLocationFormData = z.infer<typeof createLocationSchema>;

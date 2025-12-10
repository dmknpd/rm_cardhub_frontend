import { z } from "zod";

export const cardSetSchema = z.object({
  name: z
    .string()
    .min(3, { message: "Name must be at least 3 characters" })
    .max(50, { message: "Name must be at most 100 characters" }),
  bonus_rating: z.number().min(1, { message: "Bonus rating is required" }),
  cardsId: z.array(z.number()).refine((arr) => arr.length > 0, {
    message: "Select at least one card",
  }),
});

export type CardSetFormData = z.infer<typeof cardSetSchema>;

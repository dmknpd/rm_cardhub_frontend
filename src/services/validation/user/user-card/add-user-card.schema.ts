import { z } from "zod";

export const addUserCardSchema = z.object({
  cardId: z.number().min(1, { message: "Select card" }),
});

export type AddUserCardFormData = z.infer<typeof addUserCardSchema>;

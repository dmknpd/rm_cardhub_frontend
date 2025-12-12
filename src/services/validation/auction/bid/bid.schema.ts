import { z } from "zod";

export const bidSchema = z.object({
  amount: z.number().min(1, { message: "Amount must be at least 1" }),
});

export type BidFormData = z.infer<typeof bidSchema>;

import { z } from "zod";

export const paymentSchema = z.object({
  quantity: z.number().min(1, { message: "Quantity is required" }),
});

export type PaymentFormData = z.infer<typeof paymentSchema>;

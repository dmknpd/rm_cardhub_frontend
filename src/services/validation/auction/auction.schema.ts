import { z } from "zod";

export const auctionSchema = z.object({
  start_price: z.number().min(1, { message: "Start price must be at least 1" }),

  min_bid_step: z
    .number()
    .min(1, { message: "Min bid step must be at least 1" }),

  max_bid: z
    .number()
    .min(1, { message: "Max bid must be at least 1" })
    .optional(),

  min_duration_seconds: z
    .number()
    .min(60, { message: "Min duration must be at least 60 second" })
    .optional(),

  extension_seconds: z
    .number()
    .min(1, { message: "Min extension must be at least 1 second" })
    .optional(),

  userCardId: z.number().min(1, { message: "User Card is required" }),
});

export type AuctionFormData = z.infer<typeof auctionSchema>;

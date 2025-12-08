import { z } from "zod";

export const setCardLocationSchema = z.object({
  locationId: z.number().min(1, { message: "Select location" }),
});

export type SetCardLocationFormData = z.infer<typeof setCardLocationSchema>;

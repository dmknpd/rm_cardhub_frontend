import { z } from "zod";

export const setUserRatingSchema = z.object({
  rating: z.number().min(0, { message: "Rating must be at least 0" }),
});

export type SetUserRatingFormData = z.infer<typeof setUserRatingSchema>;

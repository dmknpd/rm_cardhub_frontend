import { z } from "zod";

export const setCardEpisodesSchema = z.object({
  episodesIds: z.array(z.number()).refine((arr) => arr.length > 0, {
    message: "Select at least one episode",
  }),
});

export type SetCardEpisodesFormData = z.infer<typeof setCardEpisodesSchema>;

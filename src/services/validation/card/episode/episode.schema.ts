import { z } from "zod";

export const episodeSchema = z.object({
  name: z.string().max(255, { message: "Name must be at most 255 characters" }),
  episode: z
    .string()
    .max(20, { message: "Episode must be at most 20 characters" })
    .refine((val) => /^S\d{2}E\d{2}$/.test(val), {
      message: "Episode must be in format S01E01",
    }),
  air_date: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: "Air date must be a valid date",
  }),
});

export type EpisodeFormData = z.infer<typeof episodeSchema>;

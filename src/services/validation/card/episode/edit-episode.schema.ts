import { z } from "zod";
import { createEpisodeSchema } from "./create-episode.schema";

export const editEpisodeSchema = createEpisodeSchema.partial();

export type EditEpisodeFormData = z.infer<typeof editEpisodeSchema>;

import { z } from "zod";
import { createLocationSchema } from "./create-location.schema";

export const editLocationSchema = createLocationSchema.partial();

export type EditLocationFormData = z.infer<typeof editLocationSchema>;

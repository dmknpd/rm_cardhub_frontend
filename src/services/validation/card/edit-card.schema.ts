import { z } from "zod";

import { createCardSchema } from "./create-card.schema";

export const editCardSchema = createCardSchema.partial();

export type EditCardFormData = z.infer<typeof editCardSchema>;

import { z } from "zod";

export const chatSchema = z.object({
  userIds: z.array(z.number()).refine((arr) => arr.length > 0, {
    message: "Select at least one User",
  }),
});

export type ChatFormData = z.infer<typeof chatSchema>;

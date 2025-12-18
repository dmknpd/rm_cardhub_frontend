import { z } from "zod";

export const chatSchema = z.object({
  targetUserId: z.number().min(1, { message: "Select User" }),
});

export type ChatFormData = z.infer<typeof chatSchema>;

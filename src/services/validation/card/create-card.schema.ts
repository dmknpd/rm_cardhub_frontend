import { z } from "zod";
import {
  CardRarityEnum,
  CharacterTypeEnum,
} from "../../../types/card/card.type";

export const createCardSchema = z.object({
  name: z
    .string()
    .min(3, { message: "Name must be at least 3 characters" })
    .max(50, { message: "Name must be at most 100 characters" }),
  rarity: z.enum(CardRarityEnum),
  character_type: z.enum(CharacterTypeEnum),
  image: z
    .url({ message: "Image must be a valid URL" })
    .nullable()
    .or(z.literal("").transform(() => null)),
});

export type CreateCardFormData = z.infer<typeof createCardSchema>;

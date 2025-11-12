import { z } from "zod";
import {
  CardRarityEnum,
  CharacterTypeEnum,
} from "../../../types/card/card.type";

export const editCardSchema = z.object({
  name: z
    .string()
    .min(3, { message: "Name must be at least 3 characters" })
    .max(50, { message: "Name must be at most 100 characters" })
    .optional(),
  rarity: z.enum(CardRarityEnum).optional(),
  character_type: z.enum(CharacterTypeEnum).optional(),
  image: z.url({ message: "Image must be a valid URL" }).optional(),
});

export type EditCardFormData = z.infer<typeof editCardSchema>;

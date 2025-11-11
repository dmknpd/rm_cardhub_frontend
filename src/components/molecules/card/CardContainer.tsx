import clsx from "clsx";
import type { ChildrenProps } from "../../../types/ChildrenProps.types";
import type { CardRarityType } from "../../../types/card/card.type";

const rarityColors: Record<CardRarityType, string> = {
  common: "border-gray-400 shadow-gray-500",
  rare: "border-sky-500 shadow-sky-600",
  epic: "border-purple-500 shadow-purple-700",
  legendary: "border-amber-400 shadow-amber-500",
};

interface CardProps extends ChildrenProps {
  rarity: CardRarityType;
}

export const CardContainer = ({ rarity, children }: CardProps) => (
  <li
    className={clsx(
      "relative card bg-base-200 border-2 shadow-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl hover:brightness-110",
      rarityColors[rarity]
    )}
  >
    {children}
    <div
      className={clsx(
        "absolute inset-0 pointer-events-none border-4 opacity-70 rounded-lg",
        rarityColors[rarity]
      )}
    />
  </li>
);

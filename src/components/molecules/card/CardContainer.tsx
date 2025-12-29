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
  className?: string;
}

export const CardContainer = ({ rarity, children, className }: CardProps) => (
  <div
    className={clsx(
      "relative card h-[350px] w-60 bg-gray-900 light:bg-neutral-200 border-2 shadow-lg light:shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl light:hover:shadow-lg hover:brightness-110 light:hover:brightness-100",
      rarityColors[rarity],
      className
    )}
  >
    {children}
    <div
      className={clsx(
        "absolute inset-0 pointer-events-none border-4 opacity-70 rounded-lg",
        rarityColors[rarity]
      )}
    />
  </div>
);

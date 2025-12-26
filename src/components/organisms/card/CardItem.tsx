import { CardRarityBadge } from "../../atoms/card/CardRarityBadge";
import { CardContainer } from "../../molecules/card/CardContainer";
import { CardImage } from "../../molecules/card/CardImage";
import { CardInfoBadge } from "../../atoms/card/CardInfoBadge";
import type { Card } from "../../../types/card/card.type";
import clsx from "clsx";

export interface CardItemProps {
  card: Card;
  className?: string;
}

export const CardItem = ({ card, className }: CardItemProps) => {
  const opacityClass =
    card.isCollected === false ? "grayscale brightness-75 opacity-80" : "";

  return (
    <CardContainer
      rarity={card.rarity}
      className={clsx(opacityClass, className)}
    >
      <CardImage src={card.image} alt={card.name} />

      <div className="card-body pt-1 pb-3 px-4 text-center justify-between text-white light:text-black relative z-10">
        <h2 className="card-title text-lg text-left leading-5 font-bold drop-shadow-md">
          {card.name}
        </h2>

        <div className="flex gap-2 items-center justify-between">
          <CardInfoBadge info={card.character_type} className="badge-accent" />

          <CardInfoBadge
            info={new Date(card.created_at).toLocaleDateString()}
            className="text-gray-300 light:text-black"
          />
        </div>
      </div>

      <CardRarityBadge rarity={card.rarity} />
    </CardContainer>
  );
};

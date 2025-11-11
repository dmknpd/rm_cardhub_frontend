import { CardRarityBadge } from "../../atoms/card/CardRarityBadge";
import { CardContainer } from "../../molecules/card/CardContainer";
import { CardImage } from "../../molecules/card/CardImage";
import { CardInfoBadge } from "../../atoms/card/CardInfoBadge";
import type { Card } from "../../../types/card/card.type";

interface CardListItemProps {
  card: Card;
}

export const CardListItem = ({ card }: CardListItemProps) => {
  return (
    <CardContainer rarity={card.rarity}>
      <CardImage src={card.image} alt={card.name} />

      <div className="card-body gap-4 pt-2 pb-4 px-4 text-center justify-between text-white relative z-10">
        <h2 className="card-title text-lg text-left font-bold drop-shadow-md">
          {card.name}
        </h2>

        <div className="flex gap-2 items-center justify-between">
          <CardInfoBadge info={card.character_type} className="badge-accent" />

          <CardInfoBadge
            info={new Date(card.created_at).toLocaleDateString("ru-RU")}
            className="text-gray-300"
          />
        </div>
      </div>

      <CardRarityBadge rarity={card.rarity} />
    </CardContainer>
  );
};

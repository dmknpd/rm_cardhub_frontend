import { CardRarityBadge } from "../../atoms/card/CardRarityBadge";
import { Card } from "../../molecules/card/Card";
import { CardImage } from "../../molecules/card/CardImage";
import { CardInfoBadge } from "../../atoms/card/CardInfoBadge";

export const CardListItem = () => {
  const card = {
    id: 1,
    name: "Rick Sanchez",
    image: "https://rickandmortyapi.com/api/character/avatar/1.jpeg",
    character_type: "Human",
    rarity: "legendary",
    active: true,
    created_at: "2025-10-21T07:37:53.580Z",
  };

  return (
    <Card rarity={card.rarity}>
      <CardImage src={card.image} alt={card.name} />

      <div className="card-body gap-4 pt-2 pb-4 px-4 text-center text-white relative z-10">
        <h2 className="card-title text-xl font-bold drop-shadow-md">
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
    </Card>
  );
};

import type { CardFullInfo } from "../../../types/card/card.type";
import { CardInfo } from "./CardInfo";
import { CardPriceChart } from "./CardPriceChart";
import { EpisodeInfo } from "./episode/EpisodeInfo";
import { LocationInfo } from "./location/LocationInfo";

interface CardInfoBlockProps {
  card: CardFullInfo;
  isAdmin: boolean;
}

export const CardInfoBlock = ({ card, isAdmin }: CardInfoBlockProps) => {
  const location = card.location;
  const episodes = card.episodes;

  return (
    <div className="space-y-6 flex flex-col items-center">
      <CardInfo card={card} isAdmin={isAdmin} />
      <LocationInfo cardId={card.id} location={location} />
      <EpisodeInfo cardId={card.id} episodes={episodes} />
      <CardPriceChart cardId={card.id} />
    </div>
  );
};

import type { CardFullInfo } from "../../../types/card/card.type";
import { CardInfo } from "../../molecules/card/CardInfo";
import { EpisodeInfo } from "../../molecules/card/EpisodeInfo";
import { LocationInfo } from "../../molecules/card/LocationInfo";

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
      <LocationInfo location={location} />
      <EpisodeInfo episodes={episodes} />
    </div>
  );
};

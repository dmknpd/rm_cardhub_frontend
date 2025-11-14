import type { Episode } from "../../../../types/card/card.type";
import { Button } from "../../../atoms/Button";
import { InfoField } from "../../../atoms/InfoField";
import { InfoContainer } from "../../../molecules/InfoContainer";

interface EpisodeInfoProps {
  episodes?: Episode[];
}

export const EpisodeInfo = ({ episodes }: EpisodeInfoProps) => (
  <InfoContainer title="Episodes">
    {episodes && episodes.length > 0 ? (
      <div className="space-y-4">
        {episodes.map((episode) => (
          <InfoField
            key={episode.id}
            label={episode.episode}
            value={episode.name}
          />
        ))}
      </div>
    ) : (
      <Button>Add Episodes</Button>
    )}
  </InfoContainer>
);

import { InfoField } from "../../atoms/InfoField";
import type { Episode } from "../../../types/card/card.type";
import { Button } from "../../atoms/Button";

interface EpisodeInfoProps {
  episodes?: Episode[];
}

export const EpisodeInfo = ({ episodes }: EpisodeInfoProps) => (
  <div className="max-w-xl w-full bg-gray-800 rounded-lg shadow-lg p-6">
    <div className="relative">
      <h1 className="text-2xl font-semibold mb-6 text-center">Episodes</h1>
    </div>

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
  </div>
);

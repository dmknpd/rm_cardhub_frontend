import { useI18n } from "../../../../hooks/i18n/useI18n";
import type { Episode } from "../../../../types/card/card.type";
import { InfoField } from "../../../atoms/InfoField";
import { InfoContainer } from "../../../molecules/InfoContainer";
import { SetCardEpisodesModal } from "../SetCardEpisodesModal";

interface EpisodeInfoProps {
  cardId: number;
  episodes?: Episode[];
}

export const EpisodeInfo = ({ cardId, episodes }: EpisodeInfoProps) => {
  const { t } = useI18n();

  return (
    <InfoContainer
      title={t("episodes.title")}
      actions={
        !!episodes?.length && (
          <SetCardEpisodesModal cardId={cardId} episodes={episodes} />
        )
      }
    >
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
        <SetCardEpisodesModal
          variant="accent"
          cardId={cardId}
          episodes={episodes}
        />
      )}
    </InfoContainer>
  );
};

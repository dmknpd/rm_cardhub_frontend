import { useController, type Control } from "react-hook-form";
import type { Episode } from "../../../../types/card/card.type";
import type { SetCardEpisodesFormData } from "../../../../services/validation/card/set-card-episodes.schema";
import { useState } from "react";
import { ChipsAutocompleteField, type Chip } from "../../ChipsAutocomplete";
import { useGetEpisodesPaginatedQuery } from "../../../../services/api/card/episode/episode.api";
import { useI18n } from "../../../../hooks/i18n/useI18n";

interface EpisodesChipsAutocompleteProps {
  control: Control<SetCardEpisodesFormData>;
  name: "episodesIds";
  initialEpisodes?: Episode[];
}

export const EpisodesChipsAutocomplete = ({
  control,
  name,
  initialEpisodes,
}: EpisodesChipsAutocompleteProps) => {
  const { t } = useI18n();

  const [selectedChips, setSelectedChips] = useState<Chip[]>(
    formatToChip(initialEpisodes || [])
  );
  const [search, setSearch] = useState("");

  const {
    field: { onChange },
    fieldState: { error },
  } = useController({
    name,
    control,
  });

  const { data, isFetching } = useGetEpisodesPaginatedQuery(
    { search, sortDir: "ASC" },
    { skip: search.length < 2 }
  );

  const episodes = data?.data || [];
  const optionsEpisodes = formatToChip(episodes);

  function formatToChip(episodes: Episode[]) {
    return episodes.map((episode) => {
      return {
        id: episode.id,
        name: episode.episode,
      };
    });
  }

  const handleSelect = (chips: Chip[]) => {
    setSelectedChips(chips);
    onChange(chips.map((c) => c.id));
  };

  return (
    <ChipsAutocompleteField
      label={t("episodes.title")}
      chips={selectedChips}
      options={optionsEpisodes}
      search={search}
      onSearchChange={setSearch}
      onSelect={handleSelect}
      error={error}
      isLoading={isFetching}
    />
  );
};

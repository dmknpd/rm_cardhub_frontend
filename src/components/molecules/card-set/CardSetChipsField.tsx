import { useController, type Control } from "react-hook-form";
import { useState } from "react";
import { ChipsAutocompleteField, type Chip } from "../ChipsAutocomplete";
import type { CardSetFormData } from "../../../services/validation/card-set/card-set.schema";
import type { Card } from "../../../types/card/card.type";
import { useGetCardsPaginatedQuery } from "../../../services/api/card/card.api";
import { useI18n } from "../../../hooks/i18n/useI18n";

interface CardSetChipsAutocompleteProps {
  control: Control<CardSetFormData>;
  name: "cardsId";
  initialCards?: Card[];
}

export const CardSetChipsAutocomplete = ({
  control,
  name,
  initialCards,
}: CardSetChipsAutocompleteProps) => {
  const { t } = useI18n();

  const [search, setSearch] = useState("");
  const [selectedChips, setSelectedChips] = useState<Chip[]>(
    formatToChip(initialCards || [])
  );

  const {
    field: { onChange },
    fieldState: { error },
  } = useController({
    name,
    control,
  });

  const { data, isFetching } = useGetCardsPaginatedQuery(
    { search, sortDir: "ASC" },
    { skip: search.length < 2 }
  );

  const cards = data?.data || [];
  const optionsCards = formatToChip(cards);

  function formatToChip(cards: Card[]) {
    return cards.map((card) => {
      return {
        id: card.id,
        name: card.name,
      };
    });
  }

  const handleSelect = (chips: Chip[]) => {
    setSelectedChips(chips);
    onChange(chips.map((c) => c.id));
  };

  return (
    <ChipsAutocompleteField
      label={t("cards.title")}
      chips={selectedChips}
      options={optionsCards}
      search={search}
      onSearchChange={setSearch}
      onSelect={handleSelect}
      error={error}
      isLoading={isFetching}
      chipCols={2}
    />
  );
};

import { useController, type Control } from "react-hook-form";
import { useState } from "react";
import { ChipsAutocompleteField, type Chip } from "../ChipsAutocomplete";
import type { CardSetFormData } from "../../../services/validation/card-set/card-set.schema";
import type { Card } from "../../../types/card/card.type";
import { useGetCardsPaginatedQuery } from "../../../services/api/card/card.api";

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
  const [search, setSearch] = useState("");

  const {
    field: { onChange },
    fieldState: { error },
  } = useController({
    name,
    control,
  });

  const { data, isFetching } = useGetCardsPaginatedQuery(
    { search, orderDir: "ASC" },
    { skip: search.length < 2 }
  );

  const cards = data?.data || [];
  const optionsCards = formatToChip(cards);

  const initialChips = formatToChip(initialCards || []);

  function formatToChip(cards: Card[]) {
    return cards.map((card) => {
      return {
        id: card.id,
        name: card.name,
      };
    });
  }

  const handleSelect = (chips: Chip[]) => {
    onChange(chips.map((c) => c.id));
  };

  return (
    <ChipsAutocompleteField
      label="Cards"
      options={optionsCards}
      selectedChips={initialChips}
      search={search}
      onSearchChange={setSearch}
      onSelect={handleSelect}
      error={error}
      isLoading={isFetching}
      chipCols={2}
    />
  );
};

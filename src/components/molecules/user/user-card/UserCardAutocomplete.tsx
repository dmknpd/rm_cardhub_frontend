import { useState } from "react";
import { useController, type Control } from "react-hook-form";
import { Autocomplete } from "../../AutoComplete";
import { type Card } from "../../../../types/card/card.type";
import type { AddUserCardFormData } from "../../../../services/validation/user/user-card/add-user-card.schema";
import { useGetCardsPaginatedQuery } from "../../../../services/api/card/card.api";
import { useI18n } from "../../../../hooks/i18n/useI18n";

interface UserCardAutocompleteProps {
  control: Control<AddUserCardFormData>;
  name: "cardId";
}

export const UserCardAutocomplete = ({
  control,
  name,
}: UserCardAutocompleteProps) => {
  const { t } = useI18n();

  const [search, setSearch] = useState("");

  const {
    field: { onChange },
    fieldState: { error },
  } = useController({
    name,
    control,
  });

  const { data, isFetching } = useGetCardsPaginatedQuery(
    { search, sortDir: "DESC" },
    { skip: search.length < 2 }
  );

  const cards = data?.data || [];

  const handleSelect = (card: Card) => {
    setSearch(card.name);
    onChange(card.id);
  };

  return (
    <Autocomplete
      label={t("cards.single")}
      search={search}
      options={cards}
      onChange={setSearch}
      onSelect={handleSelect}
      isLoading={isFetching}
      error={error}
      optionKey="name"
    />
  );
};

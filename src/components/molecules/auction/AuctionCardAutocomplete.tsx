import { useState } from "react";
import { useController, type Control } from "react-hook-form";
import { Autocomplete } from "../AutoComplete";
import type { AuctionFormData } from "../../../services/validation/auction/auction.schema";
import { useGetUserCardsPaginatedQuery } from "../../../services/api/user/user-card/user-card.api";
import { useAuth } from "../../../hooks/auth/useAuth";
import type { Card } from "../../../types/card/card.type";
import { useI18n } from "../../../hooks/i18n/useI18n";

interface UserCardAutocompleteProps {
  control: Control<AuctionFormData>;
  name: "userCardId";
}

export const AuctionCardAutocomplete = ({
  control,
  name,
}: UserCardAutocompleteProps) => {
  const { t } = useI18n();

  const { userId } = useAuth();
  const [search, setSearch] = useState("");

  const {
    field: { onChange },
    fieldState: { error },
  } = useController({
    name,
    control,
  });

  const { data, isFetching } = useGetUserCardsPaginatedQuery(
    { id: userId!, data: { search, sortBy: "name", sortDir: "ASC", limit: 100 } },
    { skip: !userId },
  );

  const userCards = data?.data?.userCards || [];
  const cards = userCards.map((userCard) => userCard.card);

  const handleSelect = (card: Card) => {
    setSearch(card.name);

    const userCard = userCards.find((userCard) => userCard.card.id === card.id);
    onChange(userCard!.id);
  };

  return (
    <Autocomplete
      label={t("userCards.single")}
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

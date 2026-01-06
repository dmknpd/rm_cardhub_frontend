import { useState } from "react";
import { useController, type Control } from "react-hook-form";
import type { User } from "../../../types/user/user.type";
import { useGetUsersPaginatedQuery } from "../../../services/api/user/user.api";
import type { ChatFormData } from "../../../services/validation/chat/chat.schema";
import { useI18n } from "../../../hooks/i18n/useI18n";
import { ChipsAutocompleteField, type Chip } from "../ChipsAutocomplete";

interface UserChatChipsAutocompleteProps {
  control: Control<ChatFormData>;
  name: "userIds";
}

export const UserChatChipsAutocomplete = ({
  control,
  name,
}: UserChatChipsAutocompleteProps) => {
  const { t } = useI18n();

  const [search, setSearch] = useState("");

  const {
    field: { onChange, value },
    fieldState: { error },
  } = useController({
    name,
    control,
  });

  const { data, isFetching } = useGetUsersPaginatedQuery(
    { search, sortDir: "DESC" },
    { skip: search.length < 2 }
  );

  const users = data?.data || [];
  const optionsCards = formatToChip(users);

  const selectedChips = optionsCards.filter((user) => value?.includes(user.id));

  const handleSelect = (chips: Chip[]) => {
    onChange(chips.map((c) => c.id));
  };

  function formatToChip(users: User[]) {
    return users.map((user) => {
      return {
        id: user.id,
        name: user.login,
      };
    });
  }

  return (
    <ChipsAutocompleteField
      label={t("users.single")}
      options={optionsCards}
      selectedChips={selectedChips}
      search={search}
      onSearchChange={setSearch}
      onSelect={handleSelect}
      error={error}
      isLoading={isFetching}
      chipCols={2}
    />
  );
};

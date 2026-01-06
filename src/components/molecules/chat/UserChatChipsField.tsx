import { useEffect, useState } from "react";
import { useController, type Control } from "react-hook-form";
import type { User } from "../../../types/user/user.type";
import { useGetUsersPaginatedQuery } from "../../../services/api/user/user.api";
import type { ChatFormData } from "../../../services/validation/chat/chat.schema";
import { useI18n } from "../../../hooks/i18n/useI18n";
import { ChipsAutocompleteField, type Chip } from "../ChipsAutocomplete";

interface UserChatChipsFieldProps {
  control: Control<ChatFormData>;
  name: "userIds";
}

export const UserChatChipsField = ({
  control,
  name,
}: UserChatChipsFieldProps) => {
  const { t } = useI18n();

  const [selectedChips, setSelectedChips] = useState<Chip[]>([]);
  const [search, setSearch] = useState("");

  const {
    field: { onChange, value },
    fieldState: { error },
  } = useController({
    name,
    control,
  });

  useEffect(() => {
    if (!value || value.length === 0) {
      setSelectedChips([]);
    }
  }, [value]);

  const { data, isFetching } = useGetUsersPaginatedQuery(
    { search, sortDir: "DESC" },
    { skip: search.length < 2 }
  );

  const users = data?.data || [];
  const optionsCards = formatToChip(users);

  const handleSelect = (chips: Chip[]) => {
    setSelectedChips(chips);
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

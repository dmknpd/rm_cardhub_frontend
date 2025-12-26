import { useState } from "react";
import { useController, type Control } from "react-hook-form";
import { Autocomplete } from "../AutoComplete";
import type { User } from "../../../types/user/user.type";
import { useGetUsersPaginatedQuery } from "../../../services/api/user/user.api";
import type { ChatFormData } from "../../../services/validation/chat/chat.schema";
import { useI18n } from "../../../hooks/i18n/useI18n";

interface UserChatAutocompleteProps {
  control: Control<ChatFormData>;
  name: "targetUserId";
}

export const UserChatAutocomplete = ({
  control,
  name,
}: UserChatAutocompleteProps) => {
  const { t } = useI18n();

  const [search, setSearch] = useState("");

  const {
    field: { onChange },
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

  const handleSelect = (user: User) => {
    setSearch(user.login);
    onChange(user.id);
  };

  return (
    <Autocomplete
      label={t("users.single")}
      search={search}
      options={users}
      onChange={setSearch}
      onSelect={handleSelect}
      isLoading={isFetching}
      error={error}
      optionKey="login"
    />
  );
};

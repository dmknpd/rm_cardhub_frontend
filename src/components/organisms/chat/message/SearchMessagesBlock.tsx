import { useState } from "react";
import { useGetSearchMessagesQuery } from "../../../../services/api/chat/chat.api";
import { Loader } from "../../../atoms/Loader";
import { SearchInput } from "../../../molecules/SearchInput";
import { useI18n } from "../../../../hooks/i18n/useI18n";
import type { Chat } from "../../../../types/chat/chat.type";
import { useAuth } from "../../../../hooks/auth/useAuth";
import { Button } from "../../../atoms/Button";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { SearchMessageItem } from "../../../molecules/chat/message/SearchMessageItem";

interface SearchMessagesBlockProps {
  chat: Chat;
  onClose: () => void;
  onMessageClick: (id: number) => void;
}

export const SearchMessagesBlock = ({
  chat,
  onClose,
  onMessageClick,
}: SearchMessagesBlockProps) => {
  const { t } = useI18n();
  const { userId } = useAuth();

  const [search, setSearch] = useState("");
  const canSearch = search.trim().length >= 2;

  const { data, isLoading, isError } = useGetSearchMessagesQuery(
    { id: chat.id, search },
    {
      skip: !canSearch,
    }
  );

  const messages = data?.data ?? [];
  const isEmpty = messages.length === 0;

  const otherUser = chat.users.find((user) => user.id !== userId);

  return (
    <div className="flex flex-col gap-3">
      <div className="w-64">
        <SearchInput search={search} setSearch={setSearch} />
      </div>

      <div className="border-b border-b-gray-600">
        <p className="p-1 text-sm text-gray-400">Search in chat:</p>
        <div className="flex justify-between">
          <p className="p-2 font-semibold ">{otherUser?.login}</p>
          <Button variant="header" onClick={onClose}>
            <XMarkIcon className="size-5" />
          </Button>
        </div>
      </div>

      {!canSearch && (
        <div className="text-center text-gray-400 py-6">
          {t("chats.searchMessages")}
        </div>
      )}

      {canSearch && isLoading && (
        <div className="flex justify-center py-6">
          <Loader />
        </div>
      )}

      {canSearch && !isLoading && (isError || isEmpty) && (
        <div className="text-center text-gray-400 py-6">
          {t("errors.nothingFound")}
        </div>
      )}

      {canSearch && !isLoading && messages.length > 0 && (
        <>
          <p className="text-gray-400 text-sm">
            Found {data?.pagination.total} messages
          </p>
          <ul className="flex flex-col gap-4 w-64 overflow-y-auto overflow-x-hidden">
            {messages.map((message) => (
              <li key={message.id} onClick={() => onMessageClick(message.id)}>
                <SearchMessageItem search={search} message={message} />
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
};

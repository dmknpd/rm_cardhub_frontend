import { useState } from "react";
import { useGetAllUserChatsQuery } from "../../../services/api/chat/chat.api";
import { Loader } from "../../atoms/Loader";
import { ChatListItem } from "./ChatListItem";
import { CreateChatModal } from "./CreateChatModal";
import { SearchInput } from "../../molecules/SearchInput";
import { useI18n } from "../../../hooks/i18n/useI18n";

interface ChatListProps {
  setChatId: (value: number) => void;
  selectedChatId?: number;
}

export const ChatList = ({ setChatId, selectedChatId }: ChatListProps) => {
  const { t } = useI18n();

  const [search, setSearch] = useState("");

  const { data, isLoading, isError } = useGetAllUserChatsQuery(search, {
    skip: false,
    refetchOnMountOrArgChange: false,
  });

  if (isLoading) {
    return (
      <div className="flex flex-col gap-4 w-64 bg-gray-800 light:bg-neutral-200 light:border-neutral-400">
        <Loader />
      </div>
    );
  }

  if (isError || !data?.data) {
    return (
      <div className="flex flex-col items-center justify-center font-semibold gap-4 w-64 bg-gray-800 light:bg-neutral-200 light:border-neutral-400 light:text-black/30">
        {t("chats.notFound")}
      </div>
    );
  }

  const isEmpty = data.data.length === 0;

  const chats = [...data.data].sort((a, b) => {
    const lastA = a.messages?.[a.messages.length - 1];
    const lastB = b.messages?.[b.messages.length - 1];

    if (!lastA) return 1;
    if (!lastB) return -1;

    return (
      new Date(lastB.created_at).getTime() -
      new Date(lastA.created_at).getTime()
    );
  });

  return (
    <div className="flex flex-col gap-4">
      <div className="w-64">
        <SearchInput search={search} setSearch={setSearch} />
      </div>

      {isEmpty ? (
        <div className="text-center text-gray-400 py-6">
          {t("errors.nothingFound")}
        </div>
      ) : (
        <ul className="flex flex-col gap-4 overflow-y-auto overflow-x-hidden">
          {chats.map((chat) => (
            <ChatListItem
              chat={chat}
              key={chat.id}
              setChatId={setChatId}
              selectedChatId={selectedChatId}
            />
          ))}
        </ul>
      )}
      <div>
        <CreateChatModal />
      </div>
    </div>
  );
};

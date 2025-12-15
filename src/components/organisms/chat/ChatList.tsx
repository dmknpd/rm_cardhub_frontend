import { useGetAllUserChatsQuery } from "../../../services/api/chat/chat.api";
import { Loader } from "../../atoms/Loader";
import { ChatListItem } from "./ChatListItem";
import { CreateChatModal } from "./CreateChatModal";

interface ChatListProps {
  setChatId: (value: number) => void;
  selectedChatId?: number;
}

export const ChatList = ({ setChatId, selectedChatId }: ChatListProps) => {
  const { data, isLoading, isError } = useGetAllUserChatsQuery(undefined, {
    skip: false,
    refetchOnMountOrArgChange: false,
  });

  if (isLoading) {
    return (
      <div className="flex flex-col gap-4 w-64 bg-gray-800">
        <Loader />
      </div>
    );
  }

  if (isError || !data?.data) {
    return (
      <div className="flex flex-col items-center justify-center font-semibold gap-4 w-64 bg-gray-800">
        Chats not found
      </div>
    );
  }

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
    <ul className="flex flex-col gap-4 overflow-y-auto overflow-x-hidden">
      {chats.map((chat) => (
        <ChatListItem
          chat={chat}
          key={chat.id}
          setChatId={setChatId}
          selectedChatId={selectedChatId}
        />
      ))}
      <li>
        <CreateChatModal />
      </li>
    </ul>
  );
};

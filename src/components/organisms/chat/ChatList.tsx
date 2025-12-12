import { useGetAllUserChatsQuery } from "../../../services/api/chat/chat.api";
import type { Chat } from "../../../types/chat/chat.type";
import { Loader } from "../../atoms/Loader";
import { ChatListItem } from "./ChatListItem";

interface ChatListProps {
  chats: Chat[];
  currentPage?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
  setChatId: (value: number) => void;
}

export const ChatList = ({ chats, setChatId }: ChatListProps) => {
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

  return (
    <ul className="flex flex-col gap-4 overflow-y-auto overflow-x-hidden">
      {chats.map((chat) => (
        <ChatListItem chat={chat} key={chat.id} setChatId={setChatId} />
      ))}
    </ul>
  );
};

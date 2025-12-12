import type { Chat } from "../../../types/chat/chat.type";
import { ChatListItem } from "./ChatListItem";

interface ChatListProps {
  chats: Chat[];
  currentPage?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
  setChatId: (value: number) => void;
}

export const ChatList = ({ chats, setChatId }: ChatListProps) => {
  return (
    <ul className="flex flex-col gap-4 overflow-y-auto overflow-x-hidden">
      {chats.map((chat) => (
        <ChatListItem chat={chat} key={chat.id} setChatId={setChatId} />
      ))}
    </ul>
  );
};

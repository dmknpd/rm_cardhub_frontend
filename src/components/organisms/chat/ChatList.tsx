import type { Chat } from "../../../types/chat/chat.type";

interface ChatListProps {
  chats: Chat[];
  currentPage?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
}

export const ChatList = ({ chats }: ChatListProps) => {
  return (
    <div className="space-y-8">
      <ul className="flex flex-col gap-8">
        {chats.map((chat) => (
          <div className="flex flex-col gap-4">
            {chat.users.map((user) => (
              <div>{user.login}</div>
            ))}
          </div>
        ))}
      </ul>
    </div>
  );
};

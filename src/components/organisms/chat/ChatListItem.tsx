import { useAuth } from "../../../hooks/auth/useAuth";
import type { Chat } from "../../../types/chat/chat.type";

interface ChatListItemProps {
  chat: Chat;
  setChatId: (value: number) => void;
}

export const ChatListItem = ({ chat, setChatId }: ChatListItemProps) => {
  const { userId } = useAuth();

  const otherUser = chat.users.find((user) => user.id !== userId);
  if (!otherUser) return null;

  const lastMessage =
    chat.messages && chat.messages.length > 0
      ? chat.messages[chat.messages.length - 1]
      : null;
  console.log(chat);
  return (
    <li
      className="bg-gray-800 w-64 px-4 py-2 cursor-pointer"
      onClick={() => setChatId(chat.id)}
    >
      <div className="flex flex-col gap-2">
        <p className="text-xl font-bold">{otherUser.login}</p>

        {lastMessage && (
          <p className="text-sm text-gray-400 truncate">
            <span className="font-semibold">
              {lastMessage.sender.id === userId
                ? "You"
                : lastMessage.sender.login}
            </span>
            {": "}
            {lastMessage.content}
          </p>
        )}
      </div>
    </li>
  );
};

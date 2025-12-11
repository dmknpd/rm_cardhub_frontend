import type { Chat } from "../../../types/chat/chat.type";

interface ChatListItemProps {
  chat: Chat;
}

export const ChatListItem = ({ chat }: ChatListItemProps) => {
  const userId = 1;

  const otherUser = chat.users.find((user) => user.id !== userId);
  if (!otherUser) return null;

  return (
    <li className="bg-gray-800 w-64 px-4 py-2 flex flex-col gap-2">
      <div className="text-xl font-bold">{otherUser.login}</div>
      <div className="text-sm text-gray-400">
        {otherUser.login} : "Hello, how are you?"
      </div>
    </li>
  );
};

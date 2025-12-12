import clsx from "clsx";
import type { Chat } from "../../../types/chat/chat.type";

interface ChatWindowProps {
  chat: Chat | null;
}

export const ChatWindow = ({ chat }: ChatWindowProps) => {
  if (!chat)
    return (
      <div className="bg-gray-700 flex-1 flex items-center justify-center font-semibold">
        Select Chat
      </div>
    );

  const messages = chat.messages;

  if (!messages || messages.length === 0)
    return (
      <div className="bg-gray-700 flex-1 flex items-center justify-center font-semibold">
        There is no messages yet
      </div>
    );

  const userId = 1;

  const otherUser = chat.users.find((user) => user.id !== userId);
  if (!otherUser) return null;

  return (
    <div className="flex-1 flex flex-col">
      <div className="bg-gray-800 px-6 py-4 font-bold text-xl">
        {otherUser.login}
      </div>
      <div className="bg-gray-700 p-4 flex-1 overflow-y-auto">
        <div className="flex flex-col">
          {messages.map((message) => (
            <div>
              <div
                className={clsx(
                  "px-3 py-2 w-fit rounded-xl flex items-end gap-2",
                  message.sender.id === userId
                    ? "bg-gray-600 ml-auto"
                    : "bg-gray-800"
                )}
              >
                {message.content}
                <span className="text-xs text-gray-400">
                  {new Date(message.created_at).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

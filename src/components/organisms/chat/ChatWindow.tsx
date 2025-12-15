import { useAuth } from "../../../hooks/auth/useAuth";
import type { SocketChat } from "../../../types/chat/chat.type";
import { MessageBubble } from "../../atoms/chat/MessageBubble";
import { ChatInput } from "../../molecules/chat/ChatInput";

interface ChatWindowProps {
  chat: SocketChat | null;
  onSendMessage: (message: string) => void;
}

export const ChatWindow = ({ chat, onSendMessage }: ChatWindowProps) => {
  const { userId } = useAuth();
  if (!chat)
    return (
      <div className="bg-gray-700 flex-1 flex items-center justify-center font-semibold">
        Select Chat
      </div>
    );

  const messages = chat.messages;

  const otherUser = chat.users.find((u) => u.id !== userId);
  if (!otherUser) return null;

  return (
    <div className="flex-1 flex flex-col bg-gray-700">
      <div className="bg-gray-800 px-6 py-4 font-bold text-xl">
        {otherUser.login}
      </div>

      <div className="p-4 flex-1 overflow-y-auto flex flex-col">
        {messages.length === 0 ? (
          <div className="flex-1 flex items-center justify-center font-semibold text-gray-400">
            There is no messages yet
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {messages.map((message) => (
              <MessageBubble
                key={message.id}
                userIsSender={message.sender.id === userId}
                message={message}
              />
            ))}
          </div>
        )}
      </div>
      <ChatInput onSendMessage={onSendMessage} disabled={!chat} />
    </div>
  );
};

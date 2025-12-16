import { useEffect, useRef, useState } from "react";
import { useAuth } from "../../../hooks/auth/useAuth";
import type { Chat } from "../../../types/chat/chat.type";
import { ChatInput } from "../../molecules/chat/ChatInput";
import { DeleteChatModal } from "./DeleteChatModal";
import { MessageBlock } from "../../molecules/chat/message/MessageBlock";

interface ChatWindowProps {
  chat: Chat | null;
  onSendMessage: (message: string) => void;
  onDeleteMessage: (messageId: number) => void;
  onEditMessage: (messageId: number, content: string) => void;
}

export const ChatWindow = ({
  chat,
  onSendMessage,
  onDeleteMessage,
  onEditMessage,
}: ChatWindowProps) => {
  const { userId } = useAuth();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [editingMessage, setEditingMessage] = useState<{
    id: number;
    content: string;
  } | null>(null);

  useEffect(() => {
    if (!messagesEndRef.current) return;

    const parent = messagesEndRef.current.parentElement;
    if (parent) {
      parent.scrollTop = parent.scrollHeight;
    }
  }, [chat?.messages]);

  if (!chat)
    return (
      <div className="bg-gray-700 flex-1 flex items-center justify-center font-semibold rounded-sm">
        Select Chat
      </div>
    );

  const messages = chat.messages;

  const otherUser = chat.users.find((u) => u.id !== userId);
  if (!otherUser) return null;

  return (
    <div className="flex-1 flex flex-col bg-gray-700 rounded-sm">
      <div className="bg-gray-800 px-6 py-4 flex items-center justify-between">
        <h3 className="font-bold text-xl">{otherUser.login}</h3>
        <div>
          <DeleteChatModal chat={chat} />
        </div>
      </div>

      <div className="p-4 flex-1 overflow-y-auto flex flex-col">
        {messages.length === 0 ? (
          <div className="flex-1 flex items-center justify-center font-semibold text-gray-400">
            There is no messages yet
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {messages.map((message) => (
              <MessageBlock
                message={message}
                userId={userId!}
                onDeleteMessage={onDeleteMessage}
                onEditMessage={(id, content) =>
                  setEditingMessage({ id, content })
                }
                key={message.id}
              />
            ))}
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>
      <div>
        <ChatInput
          onSendMessage={onSendMessage}
          onEditMessage={onEditMessage}
          editingMessage={editingMessage}
          clearEditing={() => setEditingMessage(null)}
          disabled={!chat}
        />
      </div>
    </div>
  );
};

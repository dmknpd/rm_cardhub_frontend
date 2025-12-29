import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useAuth } from "../../../hooks/auth/useAuth";
import type { Chat } from "../../../types/chat/chat.type";
import { ChatInput } from "../../molecules/chat/ChatInput";
import { DeleteChatModal } from "./DeleteChatModal";
import { MessageBlock } from "../../molecules/chat/message/MessageBlock";
import { useI18n } from "../../../hooks/i18n/useI18n";

interface ChatWindowProps {
  chat: Chat | null;
  onSendMessage: (message: string) => void;
  onDeleteMessage: (messageId: number) => void;
  onEditMessage: (messageId: number, content: string) => void;
  loadMoreMessages: () => void;
}

export const ChatWindow = ({
  chat,
  onSendMessage,
  onDeleteMessage,
  onEditMessage,
  loadMoreMessages,
}: ChatWindowProps) => {
  const { t } = useI18n();

  const { userId } = useAuth();
  const [editingMessage, setEditingMessage] = useState<{
    id: number;
    content: string;
  } | null>(null);

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const prevScrollHeightRef = useRef<number>(0);

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop =
        scrollContainerRef.current.scrollHeight;
    }
  }, [chat?.id]);

  useLayoutEffect(() => {
    if (!scrollContainerRef.current || !chat) return;

    const currentScrollHeight = scrollContainerRef.current.scrollHeight;
    const prevScrollHeight = prevScrollHeightRef.current;

    if (prevScrollHeight > 0 && currentScrollHeight > prevScrollHeight) {
      scrollContainerRef.current.scrollTop =
        currentScrollHeight - prevScrollHeight;

      prevScrollHeightRef.current = 0;
    }
  }, [chat?.messages]);

  const handleScroll = () => {
    const container = scrollContainerRef.current;
    if (!container || !chat) return;

    if (container.scrollTop === 0 && chat.hasMore) {
      prevScrollHeightRef.current = container.scrollHeight;

      loadMoreMessages();
    }
  };

  if (!chat)
    return (
      <div className="bg-gray-700 light:bg-neutral-200 light:border-neutral-400 light:text-black/30 flex-1 flex items-center justify-center font-semibold rounded-sm">
        {t("chats.selectChat")}
      </div>
    );

  const messages = chat.messages;

  const otherUser = chat.users.find((u) => u.id !== userId);
  if (!otherUser) return null;

  return (
    <div className="flex-1 flex flex-col bg-gray-700 light:bg-neutral-100 rounded-sm">
      <div className="bg-gray-800 light:bg-neutral-200 px-6 py-4 flex items-center justify-between">
        <h3 className="font-bold text-xl">{otherUser.login}</h3>
        <div>
          <DeleteChatModal chat={chat} />
        </div>
      </div>

      <div
        className="p-4 flex-1 overflow-y-auto flex flex-col"
        ref={scrollContainerRef}
        onScroll={handleScroll}
      >
        {messages.length === 0 ? (
          <div className="flex-1 flex items-center justify-center font-semibold text-gray-400">
            {t("chats.noMessages")}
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

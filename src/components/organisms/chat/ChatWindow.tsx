import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useAuth } from "../../../hooks/auth/useAuth";
import type { Chat } from "../../../types/chat/chat.type";
import { ChatInput } from "../../molecules/chat/ChatInput";
import { DeleteChatModal } from "./DeleteChatModal";
import { MessageBlock } from "../../molecules/chat/message/MessageBlock";
import { useI18n } from "../../../hooks/i18n/useI18n";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Button } from "../../atoms/Button";

interface ChatWindowProps {
  chat: Chat | null;
  onSendMessage: (message: string) => void;
  onDeleteMessage: (messageId: number) => void;
  onEditMessage: (messageId: number, content: string) => void;
  loadMoreMessages: () => void;
  readMessages: (lastSeenMessageId: number) => void;
  onSearchMessage: () => void;
  highlightedMessageId?: number | null;
}

export const ChatWindow = ({
  chat,
  onSendMessage,
  onDeleteMessage,
  onEditMessage,
  loadMoreMessages,
  readMessages,
  onSearchMessage,
  highlightedMessageId,
}: ChatWindowProps) => {
  const { t } = useI18n();

  const { userId } = useAuth();
  const [editingMessage, setEditingMessage] = useState<{
    id: number;
    content: string;
  } | null>(null);

  const observerRef = useRef<IntersectionObserver | null>(null);
  const lastSeenMessageIdRef = useRef<number>(0);
  const debounceRef = useRef<number | null>(null);

  useEffect(() => {
    if (!chat || !scrollContainerRef.current) return;

    lastSeenMessageIdRef.current = 0;
    observerRef.current?.disconnect();

    observerRef.current = new IntersectionObserver(
      (entries) => {
        let maxSeenId = lastSeenMessageIdRef.current;

        for (const entry of entries) {
          if (!entry.isIntersecting) continue;

          const id = Number((entry.target as HTMLElement).dataset.messageId);

          if (id > maxSeenId) {
            maxSeenId = id;
          }
        }

        if (maxSeenId > lastSeenMessageIdRef.current) {
          lastSeenMessageIdRef.current = maxSeenId;

          // debounce
          if (debounceRef.current) {
            clearTimeout(debounceRef.current);
          }

          debounceRef.current = setTimeout(() => {
            readMessages(maxSeenId);
          }, 400);
        }
      },
      {
        root: scrollContainerRef.current,
        threshold: 0.6,
      }
    );

    return () => {
      observerRef.current?.disconnect();
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [chat?.id]);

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

  useEffect(() => {
    if (highlightedMessageId && scrollContainerRef.current) {
      const element = scrollContainerRef.current.querySelector(
        `[data-message-id="${highlightedMessageId}"]`
      );

      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }
    }
  }, [highlightedMessageId]);

  if (!chat)
    return (
      <div className="bg-gray-700 light:bg-neutral-200 light:border-neutral-400 light:text-black/30 flex-1 flex items-center justify-center font-semibold rounded-sm">
        {t("chats.selectChat")}
      </div>
    );

  const messages = chat.messages;

  const otherUsers = chat.users.filter((u) => u.id !== userId);
  if (!otherUsers) return null;

  return (
    <div className="flex-1 flex flex-col bg-gray-700 light:bg-neutral-100 rounded-sm">
      <div className="bg-gray-800 light:bg-neutral-200 px-6 py-4 flex items-center justify-between">
        <h3 className="font-bold text-xl">
          {otherUsers.map((user) => user.login).join(", ")}
        </h3>
        <div className="flex gap-2 items-center">
          <Button variant="header" onClick={onSearchMessage}>
            <MagnifyingGlassIcon className="size-5" />
          </Button>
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
                isGroup={otherUsers.length > 1}
                onDeleteMessage={onDeleteMessage}
                onEditMessage={(id, content) =>
                  setEditingMessage({ id, content })
                }
                observer={observerRef.current}
                isHighlighted={message.id === highlightedMessageId}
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

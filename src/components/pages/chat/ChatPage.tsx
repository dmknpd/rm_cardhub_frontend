import { useEffect, useState } from "react";
import { Layout } from "../../templates/Layout";
import { SectionHeader } from "../../atoms/SectionHeader";
import { ChatList } from "../../organisms/chat/ChatList";
import { ChatWindow } from "../../organisms/chat/ChatWindow";
import { useLocation } from "react-router-dom";
import { useChatSocket } from "../../../hooks/websocket/useChatSocket";

export const ChatPage = () => {
  const location = useLocation();

  const [chatId, setChatId] = useState<number | null>(null);
  const { chat, sendMessage, deleteMessage, editMessage, loadMoreMessages } =
    useChatSocket(chatId);

  useEffect(() => {
    const newChatId =
      (location.state as { chatId?: number | null })?.chatId ?? null;
    setChatId(newChatId);
  }, [location.state]);

  return (
    <Layout>
      <SectionHeader title="Chats" />
      <div className="flex gap-8 h-[calc(100vh-220px)]">
        <ChatList setChatId={setChatId} selectedChatId={chat?.id} />

        <ChatWindow
          chat={chat}
          onSendMessage={sendMessage}
          onDeleteMessage={deleteMessage}
          onEditMessage={editMessage}
          loadMoreMessages={loadMoreMessages}
        />
      </div>
    </Layout>
  );
};

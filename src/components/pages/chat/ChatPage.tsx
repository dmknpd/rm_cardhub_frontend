import { useState } from "react";
import { Layout } from "../../templates/Layout";
import { SectionHeader } from "../../atoms/SectionHeader";
import { ChatList } from "../../organisms/chat/ChatList";
import { ChatWindow } from "../../organisms/chat/ChatWindow";
import { useLocation } from "react-router-dom";
import { useChatSocket } from "../../../hooks/websocket/useChatSocket";

export const ChatPage = () => {
  const location = useLocation();
  const initialChatId =
    (location.state as { chatId: number | undefined } | undefined)?.chatId ||
    null;

  const [chatId, setChatId] = useState<number | null>(initialChatId);
  const { chat, sendMessage, deleteMessage, editMessage, loadMoreMessages } =
    useChatSocket(chatId);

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

import { useEffect, useState } from "react";
import { Layout } from "../../templates/Layout";
import { SectionHeader } from "../../atoms/SectionHeader";
import { ChatList } from "../../organisms/chat/ChatList";
import { ChatWindow } from "../../organisms/chat/ChatWindow";
import { useSocket } from "../../../hooks/websocket/useSocket";
import { CreateChatModal } from "../../organisms/chat/CreateChatModal";
import type { SocketChat } from "../../../types/chat/chat.type";

export const ChatPage = () => {
  const { socket } = useSocket();
  const [chatId, setChatId] = useState<number | null>(null);
  const [chat, setChat] = useState<SocketChat | null>(null);

  useEffect(() => {
    if (socket && chatId) {
      socket.emit("joinChat", { chatId });

      socket.on("joinChat", (res: SocketChat) => {
        console.log("joinChat", res);
        setChat(res);
      });
    }
  }, [socket, chatId]);

  return (
    <Layout>
      <SectionHeader title="Chats">
        <CreateChatModal />
      </SectionHeader>
      <div className="flex gap-8 h-[calc(100vh-200px)]">
        <ChatList setChatId={setChatId} />

        <ChatWindow chat={chat} />
      </div>
    </Layout>
  );
};

import { useEffect, useState } from "react";
import { Layout } from "../../templates/Layout";
import { SectionHeader } from "../../atoms/SectionHeader";
import { ChatList } from "../../organisms/chat/ChatList";
import { ChatWindow } from "../../organisms/chat/ChatWindow";
import { useSocket } from "../../../hooks/websocket/useSocket";
import type { Message, SocketChat } from "../../../types/chat/chat.type";

export const ChatPage = () => {
  const { socket } = useSocket();
  const [chatId, setChatId] = useState<number | null>(null);
  const [chat, setChat] = useState<SocketChat | null>(null);

  useEffect(() => {
    if (socket && chatId) {
      socket.emit("joinChat", { chatId });

      socket.on("joinChat", (res: SocketChat) => {
        setChat(res);
      });

      socket.on("newMessage", (data: { chatId: number; message: Message }) => {
        if (data.chatId === chatId) {
          setChat((prev) => {
            if (!prev) return null;
            return {
              ...prev,
              messages: [...prev.messages, data.message],
            };
          });
        }
      });

      return () => {
        socket.off("joinChat");
        socket.off("newMessage");
      };
    }
  }, [socket, chatId]);

  const sendMessage = (content: string) => {
    if (socket && chatId && content.trim()) {
      socket.emit("sendMessage", { chatId, content });
    }
  };

  return (
    <Layout>
      <SectionHeader title="Chats" />
      <div className="flex gap-8 h-[calc(100vh-220px)]">
        <ChatList setChatId={setChatId} />

        <ChatWindow chat={chat} onSendMessage={sendMessage} />
      </div>
    </Layout>
  );
};

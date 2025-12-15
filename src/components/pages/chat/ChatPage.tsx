import { useEffect, useState } from "react";
import { Layout } from "../../templates/Layout";
import { SectionHeader } from "../../atoms/SectionHeader";
import { ChatList } from "../../organisms/chat/ChatList";
import { ChatWindow } from "../../organisms/chat/ChatWindow";
import { useSocket } from "../../../hooks/websocket/useSocket";
import type { Chat, Message } from "../../../types/chat/chat.type";
import { updateChatLastMessage } from "../../../services/api/chat/chat.api.utils";
import { useAppDispatch } from "../../../store/hooks";
import { useLocation } from "react-router-dom";

export const ChatPage = () => {
  const { socket } = useSocket();
  const dispatch = useAppDispatch();
  const location = useLocation();

  const initialChatId =
    (location.state as { chatId: number | undefined } | undefined)?.chatId ||
    null;

  const [chatId, setChatId] = useState<number | null>(initialChatId);
  const [chat, setChat] = useState<Chat | null>(null);

  useEffect(() => {
    if (socket && chatId) {
      socket.emit("joinChat", { chatId });

      socket.on("joinChat", (res: Chat) => {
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

        handleNewMessage(data);
      });

      return () => {
        socket.off("joinChat");
        socket.off("newMessage");
      };
    }
  }, [socket, chatId]);

  const handleNewMessage = (data: { chatId: number; message: Message }) => {
    updateChatLastMessage(dispatch, data.chatId, data.message);
  };

  const sendMessage = (content: string) => {
    if (socket && chatId && content.trim()) {
      socket.emit("sendMessage", { chatId, content });
    }
  };

  return (
    <Layout>
      <SectionHeader title="Chats" />
      <div className="flex gap-8 h-[calc(100vh-220px)]">
        <ChatList setChatId={setChatId} selectedChatId={chat?.id} />

        <ChatWindow chat={chat} onSendMessage={sendMessage} />
      </div>
    </Layout>
  );
};

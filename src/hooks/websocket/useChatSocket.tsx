import { useEffect, useState } from "react";
import { useSocket } from "../websocket/useSocket";
import type { Chat, NewMessage } from "../../types/chat/chat.type";
import {
  removeChatMessageAndUpdateLast,
  updateChatLastMessage,
} from "../../services/api/chat/chat.api.utils";
import { useAppDispatch } from "../../store/hooks";

export const useChatSocket = (chatId: number | null) => {
  const { socket } = useSocket();
  const dispatch = useAppDispatch();
  const [chat, setChat] = useState<Chat | null>(null);

  useEffect(() => {
    if (!socket || !chatId) return;

    const handleJoin = (res: Chat) => setChat(res);

    const handleNewMessage = (data: NewMessage) => {
      if (data.chatId === chatId) {
        setChat((prev) =>
          prev ? { ...prev, messages: [...prev.messages, data.message] } : null
        );
        updateChatLastMessage(dispatch, data.chatId, data.message);
      }
    };

    const handleMessageDeleted = ({
      chatId: id,
      messageId,
    }: {
      chatId: number;
      messageId: number;
    }) => {
      if (id === chatId) {
        setChat((prev) =>
          prev
            ? {
                ...prev,
                messages: prev.messages.filter((m) => m.id !== messageId),
              }
            : null
        );
        removeChatMessageAndUpdateLast(dispatch, id, messageId);
      }
    };

    socket.emit("joinChat", { chatId });

    socket.on("joinChat", handleJoin);
    socket.on("newMessage", handleNewMessage);
    socket.on("messageDeleted", handleMessageDeleted);

    return () => {
      socket.emit("leaveChat", { chatId });
      socket.off("joinChat", handleJoin);
      socket.off("newMessage", handleNewMessage);
      socket.off("messageDeleted", handleMessageDeleted);
    };
  }, [socket, chatId, dispatch]);

  const sendMessage = (content: string) => {
    if (socket && chatId && content.trim()) {
      socket.emit("sendMessage", { chatId, content });
    }
  };

  const deleteMessage = (messageId: number) => {
    if (socket && chatId) {
      socket.emit("deleteMessage", { chatId, messageId });
    }
  };

  return { chat, sendMessage, deleteMessage };
};

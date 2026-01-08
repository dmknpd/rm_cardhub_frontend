import { useEffect, useState } from "react";
import { useSocket } from "../websocket/useSocket";
import type { Chat, Message, NewMessage } from "../../types/chat/chat.type";
import {
  removeChatMessageAndUpdateLast,
  updateChatLastMessage,
  updateChatMessageAndLast,
} from "../../services/api/chat/chat.api.utils";
import { useAppDispatch } from "../../store/hooks";
import { useNavigate } from "react-router-dom";

export const useChatSocket = (chatId: number | null) => {
  const { socket } = useSocket();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [chat, setChat] = useState<Chat | null>(null);

  useEffect(() => {
    if (!socket || !chatId) {
      setChat(null);
      return;
    }

    const handleJoin = (res: Chat) => setChat(res);

    const handleNewMessage = (data: NewMessage) => {
      if (data.chatId === chatId) {
        setChat((prev) =>
          prev ? { ...prev, messages: [...prev.messages, data.message] } : null
        );
        updateChatLastMessage(dispatch, data.chatId, data.message);
      }
    };

    const handleLoadMoreMessage = ({
      id: chatIdResponse,
      messages: olderMessages,
      total,
      hasMore,
    }: Chat) => {
      if (chatIdResponse === chatId) {
        setChat((prev) =>
          prev
            ? {
                ...prev,
                messages: [...olderMessages, ...prev.messages],
                total,
                hasMore,
              }
            : null
        );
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

    const handleChatDeleted = ({ chatId: id }: { chatId: number }) => {
      if (id === chatId) {
        navigate("/chats", { state: { chatId: null } });
      }
    };

    const handleMessageUpdated = ({
      chatId: id,
      message,
    }: {
      chatId: number;
      message: Message;
    }) => {
      if (id === chatId) {
        setChat((prev) =>
          prev
            ? {
                ...prev,
                messages: prev.messages.map((m) =>
                  m.id === message.id ? message : m
                ),
              }
            : null
        );

        updateChatMessageAndLast(dispatch, id, message);
      }
    };

    const handleMessagesRead = ({
      chatId: id,
      userId,
      lastSeenMessageId,
    }: {
      chatId: number;
      userId: number;
      lastSeenMessageId: number;
    }) => {
      if (id !== chatId) return;

      setChat((prev) => {
        if (!prev) return null;

        return {
          ...prev,
          messages: prev.messages.map((m) => {
            if (
              m.id <= lastSeenMessageId &&
              m.sender.id !== userId &&
              !m.isRead
            ) {
              return {
                ...m,
                isRead: true,
              };
            }
            return m;
          }),
        };
      });
    };

    socket.emit("joinChat", { chatId });

    socket.on("joinChat", handleJoin);
    socket.on("newMessage", handleNewMessage);
    socket.on("messageDeleted", handleMessageDeleted);
    socket.on("chatDeleted", handleChatDeleted);
    socket.on("messageUpdated", handleMessageUpdated);
    socket.on("loadMoreMessages", handleLoadMoreMessage);
    socket.on("messagesRead", handleMessagesRead);

    return () => {
      socket.emit("leaveChat", { chatId });
      socket.off("joinChat", handleJoin);
      socket.off("newMessage", handleNewMessage);
      socket.off("messageDeleted", handleMessageDeleted);
      socket.off("chatDeleted", handleChatDeleted);
      socket.off("messageUpdated", handleMessageUpdated);
      socket.off("loadMoreMessages", handleLoadMoreMessage);
      socket.off("messagesRead", handleMessagesRead);
    };
  }, [socket, chatId, dispatch]);

  // Actions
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

  const deleteChat = (chatId: number) => {
    if (socket) {
      socket.emit("deleteChat", { chatId });
    }
  };

  const editMessage = (messageId: number, content: string) => {
    if (socket && chatId && content.trim()) {
      socket.emit("updateMessage", { chatId, messageId, content });
    }
  };

  const loadMoreMessages = () => {
    if (socket && chatId && chat && chat.hasMore) {
      const currentSkip = chat.messages.length;

      socket.emit("loadMoreMessages", { chatId, skip: currentSkip });
    }
  };

  const readMessages = (lastSeenMessageId: number) => {
    if (socket && chatId) {
      socket.emit("readMessages", { chatId, lastSeenMessageId });
    }
  };

  return {
    chat,
    sendMessage,
    deleteMessage,
    deleteChat,
    editMessage,
    loadMoreMessages,
    readMessages,
  };
};

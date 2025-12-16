import { createContext, useEffect, useState, type ReactNode } from "react";
import { io, Socket } from "socket.io-client";
import { BACKEND_HOST } from "../config/config";
import { useAuth } from "../hooks/auth/useAuth";
import { useRefreshTokenMutation } from "../services/api/auth/auth.api";
import { useAppDispatch } from "../store/hooks";
import { setAccessToken } from "../store/auth/auth.slice";
import type { NewMessage } from "../types/chat/chat.type";
import { updateChatLastMessage } from "../services/api/chat/chat.api.utils";
import { useNotifications } from "../hooks/notification/useNotification";
import type { Card } from "../types/card/card.type";

interface OnlineUser {
  userId: number;
}

interface SocketContextType {
  socket: Socket | null;
  isConnected: boolean;
  onlineUsers: OnlineUser[];
}

const SocketContext = createContext<SocketContextType>({
  socket: null,
  isConnected: false,
  onlineUsers: [],
});

export const SocketProvider = ({ children }: { children: ReactNode }) => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [onlineUsers, setOnlineUsers] = useState<OnlineUser[]>([]);

  const dispatch = useAppDispatch();
  const [refreshToken] = useRefreshTokenMutation();

  const { accessToken } = useAuth();
  const { showNewMessageNotification, showNewCardNotification } =
    useNotifications();

  useEffect(() => {
    if (!accessToken) {
      if (socket) {
        socket.disconnect();
        setSocket(null);
        setIsConnected(false);
        setOnlineUsers([]);
      }
      return;
    }

    const newSocket = io(BACKEND_HOST, {
      withCredentials: true,
      reconnection: true,
      reconnectionAttempts: 10,
      reconnectionDelay: 1000,
      auth: {
        token: accessToken,
      },
    });

    const onConnect = () => {
      console.log("Socket connected:", newSocket.id);
      setIsConnected(true);
    };

    const onDisconnect = () => {
      console.log("Socket disconnected");
      setIsConnected(false);
    };

    const onException = async (message: string) => {
      if (
        message &&
        (message === "Invalid or expired token" || message === "Unauthorized")
      ) {
        console.log("Socket token expired. Attempting refresh...");
        newSocket.disconnect();

        try {
          const { data } = await refreshToken().unwrap();
          if (data?.accessToken) {
            dispatch(setAccessToken(data.accessToken));
          }
        } catch (error) {
          console.error("Socket refresh failed:", error);
        }
      }
    };

    const handleOnlineUsers = (users: OnlineUser[]) => {
      setOnlineUsers(users);
    };

    newSocket.on("connect", onConnect);
    newSocket.on("disconnect", onDisconnect);
    newSocket.on("exception", onException);

    newSocket.on("onlineUsers", handleOnlineUsers);
    newSocket.on("newMessageNotification", handleNewMessageNotification);

    newSocket.on("cardAcquiredNotification", handleNewCardNotification);

    setSocket(newSocket);

    return () => {
      newSocket.off("connect", onConnect);
      newSocket.off("disconnect", onDisconnect);
      newSocket.off("exception", onException);

      newSocket.off("onlineUsers", handleOnlineUsers);
      newSocket.off("newMessageNotification", handleNewMessageNotification);

      newSocket.disconnect();
    };
  }, [accessToken]);

  const handleNewMessageNotification = (data: NewMessage) => {
    const { chatId, message } = data;

    showNewMessageNotification(chatId, message);

    updateChatLastMessage(dispatch, chatId, message);
  };

  const handleNewCardNotification = (data: Card) => {
    showNewCardNotification(data);
  };

  return (
    <SocketContext.Provider value={{ socket, isConnected, onlineUsers }}>
      {children}
    </SocketContext.Provider>
  );
};

export default SocketContext;

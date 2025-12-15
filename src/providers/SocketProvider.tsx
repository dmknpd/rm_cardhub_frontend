import { createContext, useEffect, useState, type ReactNode } from "react";
import { io, Socket } from "socket.io-client";
import { BACKEND_HOST } from "../config/config";
import { useAuth } from "../hooks/auth/useAuth";
import { useRefreshTokenMutation } from "../services/api/auth/auth.api";
import { useAppDispatch } from "../store/hooks";
import { setAccessToken } from "../store/auth/auth.slice";
import type { Message } from "../types/chat/chat.type";
import { updateChatLastMessage } from "../services/api/chat/chat.api.utils";
import { useNotifications } from "../hooks/notification/useNotification";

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
  const { showNewMessageNotification } = useNotifications();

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

    newSocket.on("connect", () => {
      console.log("Socket connected:", newSocket.id);
      setIsConnected(true);
    });

    newSocket.on("disconnect", () => {
      console.log("Socket disconnected");
      setIsConnected(false);
    });

    newSocket.on("exception", async (message: string) => {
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
    });

    newSocket.on("onlineUsers", (users: OnlineUser[]) => {
      setOnlineUsers(users);
    });

    newSocket.on("newMessageNotification", handleNewMessageNotification);

    setSocket(newSocket);

    return () => {
      newSocket.disconnect();
    };
  }, [accessToken]);

  const handleNewMessageNotification = (data: {
    chatId: number;
    message: Message;
  }) => {
    const { chatId, message } = data;

    showNewMessageNotification(chatId, message);

    updateChatLastMessage(dispatch, chatId, message);
  };

  return (
    <SocketContext.Provider value={{ socket, isConnected, onlineUsers }}>
      {children}
    </SocketContext.Provider>
  );
};

export default SocketContext;

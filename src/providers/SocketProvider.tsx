import { createContext, useEffect, useState, type ReactNode } from "react";
import { io, Socket } from "socket.io-client";
import { BACKEND_HOST } from "../config/config";
import { useAuth } from "../hooks/auth/useAuth";
import { useRefreshTokenMutation } from "../services/api/auth/auth.api";
import { useAppDispatch } from "../store/hooks";
import { setAccessToken } from "../store/auth/auth.slice";
import type { NewMessage } from "../types/chat/chat.type";
import { useNotifications } from "../hooks/notification/useNotification";
import type { Card } from "../types/card/card.type";
import type { CardSet } from "../types/card-set/card-set.type";
import { baseApi } from "../services/api/api";
import type { AuctionFullInfo } from "../types/auctions/auction.type";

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
  const {
    showNewMessageNotification,
    showCardAcquiredNotification,
    showCardRemovedNotification,
    showCardSetCompletedNotification,
    showCardSetBrokenNotification,
    showAuctionStartedNotification,
    showAuctionEndedNotification,
    showAuctionCanceledNotification,
    showBidOutbidNotification,
    showBidRefundNotification,
  } = useNotifications();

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
    // Message
    newSocket.on("newMessageNotification", handleNewMessageNotification);

    // Chat
    newSocket.on("chatDeleted", handleDeleteChat);

    // Card
    newSocket.on("cardAcquiredNotification", handleCardAcquiredNotification);
    newSocket.on("cardRemovedNotification", handleCardRemovedNotification);

    // CardSet
    newSocket.on(
      "cardSetCompletedNotification",
      handleCardSetCompletedNotification
    );
    newSocket.on("cardSetBrokenNotification", handleCardSetBrokenNotification);

    // Auction
    newSocket.on(
      "auctionStartedNotification",
      handleAuctionStartedNotification
    );
    newSocket.on("auctionEndedNotification", handleAuctionEndedNotification);
    newSocket.on(
      "auctionCanceledNotification",
      handleAuctionCanceledNotification
    );

    // Bid
    newSocket.on("bidOutbidNotification", handleBidOutbidNotification);
    newSocket.on("bidRefundNotification", handleBidRefundNotification);

    setSocket(newSocket);

    return () => {
      newSocket.off("connect", onConnect);
      newSocket.off("disconnect", onDisconnect);
      newSocket.off("exception", onException);

      newSocket.off("onlineUsers", handleOnlineUsers);
      newSocket.off("newMessageNotification", handleNewMessageNotification);

      newSocket.off("cardAcquiredNotification", handleCardAcquiredNotification);
      newSocket.off("cardRemovedNotification", handleCardRemovedNotification);

      newSocket.off("cardSetCompleted", handleCardSetCompletedNotification);
      newSocket.off("cardSetBroken", handleCardSetBrokenNotification);

      newSocket.off(
        "auctionStartedNotification",
        handleAuctionStartedNotification
      );
      newSocket.off("auctionEndedNotification", handleAuctionEndedNotification);
      newSocket.off(
        "auctionCanceledNotification",
        handleAuctionCanceledNotification
      );

      newSocket.off("bidOutbidNotification", handleBidOutbidNotification);
      newSocket.off("bidRefundNotification", handleBidRefundNotification);

      newSocket.disconnect();
    };
  }, [accessToken]);

  // Message
  const handleNewMessageNotification = (data: NewMessage) => {
    const { chatId, message } = data;

    showNewMessageNotification(chatId, message);

    dispatch(baseApi.util.invalidateTags(["Chat"]));
  };

  const handleDeleteChat = () => {
    dispatch(baseApi.util.invalidateTags(["Chat"]));
  };

  // Card
  const handleCardAcquiredNotification = (data: Card) => {
    showCardAcquiredNotification(data);

    dispatch(baseApi.util.invalidateTags(["UserCard", "Notification"]));
  };

  const handleCardRemovedNotification = (data: Card) => {
    showCardRemovedNotification(data);

    dispatch(baseApi.util.invalidateTags(["UserCard", "Notification"]));
  };

  // Card Set
  const handleCardSetCompletedNotification = (data: CardSet) => {
    showCardSetCompletedNotification(data);

    dispatch(baseApi.util.invalidateTags(["CardSet", "Notification"]));
  };

  const handleCardSetBrokenNotification = (data: CardSet) => {
    showCardSetBrokenNotification(data);

    dispatch(baseApi.util.invalidateTags(["CardSet", "Notification"]));
  };

  // Auction
  const handleAuctionStartedNotification = (data: AuctionFullInfo) => {
    showAuctionStartedNotification(data);

    dispatch(baseApi.util.invalidateTags(["AuctionList", "Notification"]));
  };

  const handleAuctionEndedNotification = (data: AuctionFullInfo) => {
    showAuctionEndedNotification(data);

    dispatch(
      baseApi.util.invalidateTags([
        { type: "Auction", id: data.id },
        "Notification",
      ])
    );
  };

  const handleAuctionCanceledNotification = (data: AuctionFullInfo) => {
    showAuctionCanceledNotification(data);

    dispatch(
      baseApi.util.invalidateTags([
        { type: "Auction", id: data.id },
        "Notification",
      ])
    );
  };

  // Bid
  const handleBidOutbidNotification = (data: AuctionFullInfo) => {
    showBidOutbidNotification(data);

    dispatch(
      baseApi.util.invalidateTags([
        { type: "Auction", id: data.id },
        "Notification",
      ])
    );
  };

  const handleBidRefundNotification = (data: AuctionFullInfo) => {
    showBidRefundNotification(data);

    dispatch(
      baseApi.util.invalidateTags([
        { type: "Auction", id: data.id },
        "Notification",
      ])
    );
  };

  return (
    <SocketContext.Provider value={{ socket, isConnected, onlineUsers }}>
      {children}
    </SocketContext.Provider>
  );
};

export default SocketContext;

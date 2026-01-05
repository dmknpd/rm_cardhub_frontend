import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { NotificationToast } from "../../components/atoms/NotificationToast";
import type { Message } from "../../types/chat/chat.type";
import notificationSound from "../../assets/sounds/notification.mp3";
import type { Card } from "../../types/card/card.type";
import type { CardSet } from "../../types/card-set/card-set.type";
import { useI18n } from "../i18n/useI18n";
import type { AuctionFullInfo } from "../../types/auctions/auction.type";

export const useNotifications = () => {
  const { t } = useI18n();

  const navigate = useNavigate();
  const notificationAudio = new Audio(notificationSound);

  // Message
  const showNewMessageNotification = (chatId: number, message: Message) => {
    const sender = message.sender.login;
    const content = message.content;

    showNotification(sender, content, () => {
      navigate("/chats", { state: { chatId } });
    });
  };

  // Card
  const showCardAcquiredNotification = (card: Card) => {
    showNotification(
      t("notifications.newCard.title"),
      t("notifications.newCard.content", { name: card.name }),
      () => {
        navigate(`/cards/${card.id}`);
      }
    );
  };

  const showCardRemovedNotification = (card: Card) => {
    showNotification(
      t("notifications.cardRemoved.title"),
      t("notifications.cardRemoved.content", { name: card.name }),
      () => {
        navigate(`/cards/${card.id}`);
      }
    );
  };

  // Card Set
  const showCardSetCompletedNotification = (cardSet: CardSet) => {
    showNotification(
      t("notifications.cardSetCompleted.title"),
      t("notifications.cardSetCompleted.content", { name: cardSet.name }),
      () => {
        navigate(`/card-sets/${cardSet.id}`);
      }
    );
  };

  const showCardSetBrokenNotification = (cardSet: CardSet) => {
    showNotification(
      t("notifications.cardSetBroken.title"),
      t("notifications.cardSetBroken.content", { name: cardSet.name }),
      () => {
        navigate(`/card-sets/${cardSet.id}`);
      }
    );
  };

  // Auctions
  const showAuctionStartedNotification = (auction: AuctionFullInfo) => {
    const card = auction.userCard.card;

    showNotification(
      t("notifications.auctionStarted.title"),
      t("notifications.auctionStarted.content", { name: card.name }),
      () => {
        navigate(`/auctions/${auction.id}`);
      }
    );
  };

  const showAuctionEndedNotification = (auction: AuctionFullInfo) => {
    const card = auction.userCard.card;

    showNotification(
      t("notifications.auctionEnded.title"),
      t("notifications.auctionEnded.content", { name: card.name }),
      () => {
        navigate(`/auctions/${auction.id}`);
      }
    );
  };

  const showAuctionCanceledNotification = (auction: AuctionFullInfo) => {
    const card = auction.userCard.card;

    showNotification(
      t("notifications.auctionCanceled.title"),
      t("notifications.auctionCanceled.content", { name: card.name }),
      () => {
        navigate(`/auctions/${auction.id}`);
      }
    );
  };

  // Bids
  const showBidOutbidNotification = (auction: AuctionFullInfo) => {
    const card = auction.userCard.card;

    showNotification(
      t("notifications.bidOutbid.title"),
      t("notifications.bidOutbid.content", { name: card.name }),
      () => {
        navigate(`/auctions/${auction.id}`);
      }
    );
  };

  const showBidRefundNotification = (auction: AuctionFullInfo) => {
    const card = auction.userCard.card;

    showNotification(
      t("notifications.bidRefund.title"),
      t("notifications.bidRefund.content", { name: card.name }),
      () => {
        navigate(`/auctions/${auction.id}`);
      }
    );
  };

  const showNotification = (
    title: string,
    content: string,
    onClick: () => void
  ) => {
    playNotificationAudio();

    toast((toastInstance) => (
      <NotificationToast
        title={title}
        content={content}
        onClick={onClick}
        onDismiss={() => toast.dismiss(toastInstance.id)}
      />
    ));
  };

  const playNotificationAudio = () => {
    notificationAudio.currentTime = 0;
    notificationAudio.play().catch(() => {});
  };

  return {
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
  };
};

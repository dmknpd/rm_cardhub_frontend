import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { NotificationToast } from "../../components/atoms/NotificationToast";
import type { Message } from "../../types/chat/chat.type";
import notificationSound from "../../assets/sounds/notification.mp3";
import type { Card } from "../../types/card/card.type";
import type { CardSet } from "../../types/card-set/card-set.type";
import { useI18n } from "../i18n/useI18n";

export const useNotifications = () => {
  const { t } = useI18n();

  const navigate = useNavigate();
  const notificationAudio = new Audio(notificationSound);

  // Message
  const showNewMessageNotification = (chatId: number, message: Message) => {
    const sender = message.sender.login;
    const content = message.content;

    const handleClick = () => {
      navigate("/chats", { state: { chatId } });
    };

    playNotificationAudio();

    toast((toastInstance) => (
      <NotificationToast
        title={sender}
        content={content}
        onClick={handleClick}
        onDismiss={() => toast.dismiss(toastInstance.id)}
      />
    ));
  };

  // Card
  const showCardAcquiredNotification = (card: Card) => {
    const handleClick = () => {
      navigate(`/cards/${card.id}`);
    };

    playNotificationAudio();

    toast((toastInstance) => (
      <NotificationToast
        title={t("notifications.newCard")}
        content={card.name}
        onClick={handleClick}
        onDismiss={() => toast.dismiss(toastInstance.id)}
      />
    ));
  };

  const showCardRemovedNotification = (card: Card) => {
    const handleClick = () => {
      navigate(`/cards/${card.id}`);
    };

    playNotificationAudio();

    toast((toastInstance) => (
      <NotificationToast
        title={t("notifications.cardRemoved")}
        content={card.name}
        onClick={handleClick}
        onDismiss={() => toast.dismiss(toastInstance.id)}
      />
    ));
  };

  // Card Set
  const showCardSetCompletedNotification = (cardSet: CardSet) => {
    const handleClick = () => {
      navigate(`/card-sets/${cardSet.id}`);
    };

    playNotificationAudio();

    toast((toastInstance) => (
      <NotificationToast
        title={t("notifications.cardSetCompleted")}
        content={cardSet.name}
        onClick={handleClick}
        onDismiss={() => toast.dismiss(toastInstance.id)}
      />
    ));
  };

  const showCardSetBrokenNotification = (cardSet: CardSet) => {
    const handleClick = () => {
      navigate(`/card-sets/${cardSet.id}`);
    };

    playNotificationAudio();

    toast((toastInstance) => (
      <NotificationToast
        title={t("notifications.cardSetBroken")}
        content={cardSet.name}
        onClick={handleClick}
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
  };
};

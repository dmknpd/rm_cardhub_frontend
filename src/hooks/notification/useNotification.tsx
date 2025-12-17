import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { NotificationToast } from "../../components/atoms/NotificationToast";
import type { Message } from "../../types/chat/chat.type";
import notificationSound from "../../assets/sounds/notification.mp3";
import type { Card } from "../../types/card/card.type";
import type { CardSet } from "../../types/card-set/card-set.type";

export const useNotifications = () => {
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

    toast((t) => (
      <NotificationToast
        title={sender}
        content={content}
        onClick={handleClick}
        onDismiss={() => toast.dismiss(t.id)}
      />
    ));
  };

  // Card
  const showCardAcquiredNotification = (card: Card) => {
    const handleClick = () => {
      navigate(`/cards/${card.id}`);
    };

    playNotificationAudio();

    toast((t) => (
      <NotificationToast
        title="New Card Acquired!"
        content={card.name}
        onClick={handleClick}
        onDismiss={() => toast.dismiss(t.id)}
      />
    ));
  };

  const showCardRemovedNotification = (card: Card) => {
    const handleClick = () => {
      navigate(`/cards/${card.id}`);
    };

    playNotificationAudio();

    toast((t) => (
      <NotificationToast
        title="Card Removed!"
        content={card.name}
        onClick={handleClick}
        onDismiss={() => toast.dismiss(t.id)}
      />
    ));
  };

  // Card Set
  const showCardSetCompletedNotification = (cardSet: CardSet) => {
    const handleClick = () => {
      navigate(`/card-sets/${cardSet.id}`);
    };

    playNotificationAudio();

    toast((t) => (
      <NotificationToast
        title="Card Set Completed!"
        content={cardSet.name}
        onClick={handleClick}
        onDismiss={() => toast.dismiss(t.id)}
      />
    ));
  };

  const showCardSetBrokenNotification = (cardSet: CardSet) => {
    const handleClick = () => {
      navigate(`/card-sets/${cardSet.id}`);
    };

    playNotificationAudio();

    toast((t) => (
      <NotificationToast
        title="Card Set Broken!"
        content={cardSet.name}
        onClick={handleClick}
        onDismiss={() => toast.dismiss(t.id)}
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

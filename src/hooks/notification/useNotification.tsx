import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { NotificationToast } from "../../components/atoms/NotificationToast";
import type { Message } from "../../types/chat/chat.type";
import notificationSound from "../../assets/sounds/notification.mp3";
import type { Card } from "../../types/card/card.type";

export const useNotifications = () => {
  const navigate = useNavigate();
  const notificationAudio = new Audio(notificationSound);
  // TODO: FIX AUDIO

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

  const showNewCardNotification = (card: Card) => {
    const handleClick = () => {
      navigate(`/cards/${card.id}`);
    };

    playNotificationAudio();

    toast((t) => (
      <NotificationToast
        title="New Card Acquired"
        content={card.name}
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
    showNewCardNotification,
  };
};

import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { NotificationToast } from "../../components/atoms/NotificationToast";
import type { Message } from "../../types/chat/chat.type";

export const useNotifications = () => {
  const navigate = useNavigate();

  const showNewMessageNotification = (chatId: number, message: Message) => {
    const sender = message.sender.login;
    const content = message.content;

    const handleClick = () => {
      navigate("/chats", { state: { chatId } });
    };

    toast((t) => (
      <NotificationToast
        title={sender}
        content={content}
        onClick={handleClick}
        onDismiss={() => toast.dismiss(t.id)}
      />
    ));
  };

  return {
    showNewMessageNotification,
  };
};

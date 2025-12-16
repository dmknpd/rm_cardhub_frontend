import { MessageBubble } from "../../../atoms/chat/MessageBubble";
import type { Message } from "../../../../types/chat/chat.type";
import { PencilIcon } from "@heroicons/react/24/outline";
import { DeleteMessageModal } from "../../../organisms/chat/message/DeleteMessageModal";

interface MessageBlockProps {
  message: Message;
  userId: number;
  onDeleteMessage: (messageId: number) => void;
}

export const MessageBlock = ({
  message,
  userId,
  onDeleteMessage,
}: MessageBlockProps) => {
  const userIsSender = message.sender.id === userId;

  const handleDeleteMessage = () => {
    onDeleteMessage(message.id);
  };

  return (
    <div className="flex gap-1">
      <MessageBubble
        key={message.id}
        userIsSender={message.sender.id === userId}
        message={message}
      />
      {userIsSender && (
        <div className="flex flex-col gap-2">
          <DeleteMessageModal handleDeleteMessage={handleDeleteMessage} />
          <PencilIcon className="size-4 opacity-0 hover:opacity-100" />
        </div>
      )}
    </div>
  );
};

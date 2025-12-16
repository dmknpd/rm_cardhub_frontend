import { MessageBubble } from "../../../atoms/chat/MessageBubble";
import type { Message } from "../../../../types/chat/chat.type";
import { DeleteMessageModal } from "../../../organisms/chat/message/DeleteMessageModal";
import { useState } from "react";
import { EllipsisVerticalIcon } from "@heroicons/react/24/outline";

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
  const [isOpen, setIsOpen] = useState(false);
  const userIsSender = message.sender.id === userId;

  const handleDeleteMessage = () => {
    onDeleteMessage(message.id);
  };

  return (
    <div className="flex gap-1 relative">
      <MessageBubble userIsSender={userIsSender} message={message} />

      {userIsSender && (
        <div className="absolute top-0 -right-1">
          <button
            onClick={() => setIsOpen((prev) => !prev)}
            className="p-1 text-gray-400 hover:text-gray-200"
          >
            <EllipsisVerticalIcon className="w-5 h-5" />
          </button>

          {isOpen && (
            <div className="absolute right-0 mt-1 z-10 bg-gray-800 rounded-lg flex flex-col gap-1">
              <DeleteMessageModal handleDeleteMessage={handleDeleteMessage} />
              <DeleteMessageModal handleDeleteMessage={handleDeleteMessage} />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

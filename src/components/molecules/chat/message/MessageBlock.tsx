import { MessageBubble } from "../../../atoms/chat/MessageBubble";
import type { Message } from "../../../../types/chat/chat.type";
import { DeleteMessageModal } from "../../../organisms/chat/message/DeleteMessageModal";
import { useEffect, useRef, useState } from "react";
import { EllipsisVerticalIcon, PencilIcon } from "@heroicons/react/24/outline";
import { Button } from "../../../atoms/Button";

interface MessageBlockProps {
  message: Message;
  userId: number;
  onDeleteMessage: (messageId: number) => void;
  onEditMessage: (messageId: number, content: string) => void;
  observer?: IntersectionObserver | null;
}

export const MessageBlock = ({
  message,
  userId,
  onDeleteMessage,
  onEditMessage,
  observer,
}: MessageBlockProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const userIsSender = message.sender.id === userId;

  const handleDeleteMessage = () => {
    onDeleteMessage(message.id);
    setIsOpen(false);
  };

  const handleEditMessage = () => {
    onEditMessage(message.id, message.content);
    setIsOpen(false);
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div
      className="flex gap-1 relative"
      data-message-id={message.id}
      ref={(el) => {
        if (el && observer) {
          observer.observe(el);
        }
      }}
    >
      <MessageBubble userIsSender={userIsSender} message={message} />

      {userIsSender && (
        <div ref={menuRef} className="absolute top-0 -right-1 z-5000">
          <button
            onClick={() => setIsOpen((prev) => !prev)}
            className="p-1 cursor-pointer text-gray-400 hover:text-gray-200"
          >
            <EllipsisVerticalIcon className="size-5" />
          </button>

          {isOpen && (
            <div className="absolute right-0 -top-14 z-10 bg-gray-800 light:bg-neutral-200 rounded-lg flex flex-col gap-1 shadow-lg">
              <DeleteMessageModal handleDeleteMessage={handleDeleteMessage} />
              <Button variant="header" onClick={handleEditMessage}>
                <PencilIcon />
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

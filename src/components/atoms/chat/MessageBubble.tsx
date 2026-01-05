import clsx from "clsx";
import type { Message } from "../../../types/chat/chat.type";
import { CheckIcon } from "@heroicons/react/24/outline";

interface MessageBubbleProps {
  message: Message;
  userIsSender: boolean;
}

export const MessageBubble = ({
  message,
  userIsSender,
}: MessageBubbleProps) => {
  return (
    <div
      className={clsx(
        "px-3 py-2 w-fit rounded-xl flex items-end gap-2 max-w-10/12",
        userIsSender
          ? "bg-gray-600 light:bg-neutral-200 ml-auto pr-4"
          : "bg-gray-800 light:bg-neutral-300"
      )}
    >
      {message.content}
      <span className="flex items-center gap-1">
        <span className="text-xs text-gray-400">
          {new Date(message.created_at).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </span>
        {userIsSender && message.isRead && <CheckIcon className="size-3" />}
      </span>
    </div>
  );
};

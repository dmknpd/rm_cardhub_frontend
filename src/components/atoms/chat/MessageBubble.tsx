import clsx from "clsx";
import type { Message } from "../../../types/chat/chat.type";
import { CheckIcon } from "@heroicons/react/24/outline";

interface MessageBubbleProps {
  message: Message;
  userIsSender: boolean;
  isGroup: boolean;
}

export const MessageBubble = ({
  message,
  userIsSender,
  isGroup,
}: MessageBubbleProps) => {
  console.log(message.isRead);
  return (
    <div
      className={clsx(
        "px-3 py-2 w-fit rounded-xl flex items-end gap-2 max-w-10/12",
        userIsSender
          ? "bg-gray-600 light:bg-neutral-200 ml-auto pr-4"
          : "bg-gray-800 light:bg-neutral-300"
      )}
    >
      <div>
        {isGroup && !userIsSender && (
          <p className="text-accent font-bold">{message.sender.login}</p>
        )}
        <p>{message.content}</p>
      </div>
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

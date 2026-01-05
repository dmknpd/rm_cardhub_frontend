import type { Message } from "../../../../types/chat/chat.type";
import { CheckIcon } from "@heroicons/react/24/outline";

import { useAuth } from "../../../../hooks/auth/useAuth";

interface SearchMessageItemProps {
  message: Message;
  search: string;
}

export const SearchMessageItem = ({
  message,
  search,
}: SearchMessageItemProps) => {
  const { userId } = useAuth();

  const getHighlightedText = (text: string, highlight?: string) => {
    if (!highlight) return text;

    const regex = new RegExp(`(${highlight})`, "gi");
    const parts = text.split(regex);

    return parts.map((part, i) =>
      regex.test(part) ? (
        <span key={i} className="text-accent">
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  return (
    <div
      key={message.id}
      className="space-y-1 hover:bg-gray-800 rounded-sm cursor-pointer p-2"
    >
      <div className="flex justify-between items-center">
        <p className="font-semibold">{message.sender.login}</p>
        <div className="flex items-center gap-1">
          {message.isRead && userId === message.sender.id && (
            <CheckIcon className="size-3" />
          )}
          <p className="text-xs text-gray-400">
            {new Date(message.created_at).toLocaleDateString()}
          </p>
        </div>
      </div>
      <p className="text-gray-400 truncate">
        {getHighlightedText(message.content, search)}
      </p>
    </div>
  );
};

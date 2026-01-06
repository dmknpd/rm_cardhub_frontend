import clsx from "clsx";
import { useAuth } from "../../../hooks/auth/useAuth";
import type { Chat } from "../../../types/chat/chat.type";
import { useI18n } from "../../../hooks/i18n/useI18n";

interface ChatListItemProps {
  chat: Chat;
  setChatId: (value: number) => void;
  selectedChatId?: number;
}

export const ChatListItem = ({
  chat,
  setChatId,
  selectedChatId,
}: ChatListItemProps) => {
  const { t } = useI18n();

  const { userId } = useAuth();

  const otherUsers = chat.users.filter((u) => u.id !== userId);
  if (!otherUsers) return null;

  const lastMessage =
    chat.messages && chat.messages.length > 0
      ? chat.messages[chat.messages.length - 1]
      : null;

  return (
    <li
      className={clsx(
        "bg-gray-800 light:bg-neutral-100 light:border-neutral-400 light:border w-64 min-h-18 px-4 py-2 cursor-pointer rounded-sm",
        selectedChatId === chat.id && "border-accent border-2"
      )}
      onClick={() => setChatId(chat.id)}
    >
      <div className="flex flex-col gap-2 justify-between">
        <p className="text-xl font-bold">
          {otherUsers.map((user) => user.login).join(", ")}
        </p>

        {lastMessage && (
          <p className="text-sm text-gray-400 light:text-black/30 truncate">
            <span className="font-semibold">
              {lastMessage.sender.id === userId
                ? t("chats.you")
                : lastMessage.sender.login}
            </span>
            {": "}
            {lastMessage.content}
          </p>
        )}
      </div>
    </li>
  );
};

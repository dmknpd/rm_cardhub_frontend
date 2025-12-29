import {
  useEffect,
  useState,
  type ChangeEvent,
  type KeyboardEvent,
} from "react";
import { Input } from "../../atoms/Input";
import { SendIcon } from "../../atoms/SendIcon";
import { PencilIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { useI18n } from "../../../hooks/i18n/useI18n";
import clsx from "clsx";

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  onEditMessage: (id: number, content: string) => void;
  editingMessage: { id: number; content: string } | null;
  clearEditing: () => void;
  disabled?: boolean;
}

export const ChatInput = ({
  onSendMessage,
  onEditMessage,
  editingMessage,
  clearEditing,
  disabled,
}: ChatInputProps) => {
  const { t } = useI18n();

  const [message, setMessage] = useState("");

  useEffect(() => {
    if (editingMessage) {
      setMessage(editingMessage.content);
    }
  }, [editingMessage]);

  const handleSend = () => {
    if (!message.trim() || disabled) return;

    if (editingMessage) {
      onEditMessage(editingMessage.id, message);
      handleClear();
    } else {
      onSendMessage(message);
    }

    setMessage("");
  };

  const handleClear = () => {
    clearEditing();
    setMessage("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  return (
    <div className="bg-gray-800 light:bg-neutral-200 px-6 py-4 rounded-b-sm flex flex-col gap-2">
      {editingMessage && (
        <div className="flex justify-between">
          <div className="flex items-center gap-2">
            <PencilIcon className="size-4" />

            <span className="font-semibold text-accent text-lg">
              {t("chats.editing")}{" "}
            </span>
            <span>{editingMessage.content}</span>
          </div>

          {editingMessage && (
            <button onClick={handleClear}>
              <XMarkIcon className="size-6 hover:text-accent cursor-pointer" />
            </button>
          )}
        </div>
      )}
      <div className="relative">
        <Input
          placeholder={t("chats.enterMessage")}
          className="pr-12"
          value={message}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            setMessage(e.target.value)
          }
          onKeyDown={handleKeyDown}
        />
        <div className="absolute top-1.5 right-3 z-50 flex gap-2 items-center">
          <button onClick={handleSend}>
            <SendIcon
              size={30}
              className={clsx(
                "light:text-white",
                disabled ? "" : "hover:text-accent cursor-pointer"
              )}
            />
          </button>
        </div>
      </div>
    </div>
  );
};

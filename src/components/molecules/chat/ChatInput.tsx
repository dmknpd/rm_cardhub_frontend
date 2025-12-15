import { useState, type ChangeEvent, type KeyboardEvent } from "react";
import { Input } from "../../atoms/Input";
import { SendIcon } from "../../atoms/SendIcon";

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  disabled?: boolean;
}

export const ChatInput = ({ onSendMessage, disabled }: ChatInputProps) => {
  const [message, setMessage] = useState("");

  const handleSend = () => {
    if (message.trim() && !disabled) {
      onSendMessage(message);
      setMessage("");
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  return (
    <div className="bg-gray-800 px-6 py-4 font-bold text-xl relative">
      <Input
        placeholder="Enter your message"
        className="pr-12"
        value={message}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          setMessage(e.target.value)
        }
        onKeyDown={handleKeyDown}
      />
      <div className="absolute top-5 right-8 z-50" onClick={handleSend}>
        <SendIcon
          size={30}
          className={disabled ? "" : "hover:text-accent cursor-pointer"}
        />
      </div>
    </div>
  );
};

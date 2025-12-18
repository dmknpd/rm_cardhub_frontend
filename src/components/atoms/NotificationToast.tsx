import { XMarkIcon } from "@heroicons/react/24/outline";

interface NotificationToast {
  title: string;
  content: string;
  onClick?: () => void;
  onDismiss: () => void;
}

export const NotificationToast = ({
  title,
  content,
  onClick,
  onDismiss,
}: NotificationToast) => {
  const handleDismiss = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    onDismiss();
  };

  return (
    <div
      onClick={onClick}
      className="flex flex-col gap-2 w-full text-left cursor-pointer relative"
    >
      <h5 className="text-lg font-bold">{title}</h5>
      <p className="line-clamp-1">{content}</p>

      <button onClick={handleDismiss} className="absolute top-0 -right-2">
        <XMarkIcon className="h-6 w-6" />
      </button>
    </div>
  );
};

import { TrashIcon } from "@heroicons/react/24/outline";

import { ActionModal } from "../ActionModal";
import type { Chat } from "../../../types/chat/chat.type";
import { DeleteChatAction } from "../../molecules/chat/DeleteChatAction";

interface DeleteChatModalProps {
  chat: Chat;
}

export const DeleteChatModal = ({ chat }: DeleteChatModalProps) => (
  <ActionModal
    title={<TrashIcon className="h-5 w-5" />}
    ActionComponent={DeleteChatAction}
    actionProps={{ chat }}
  />
);

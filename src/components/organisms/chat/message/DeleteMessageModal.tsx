import { TrashIcon } from "@heroicons/react/24/outline";

import { ActionModal } from "../../ActionModal";
import { DeleteMessageAction } from "../../../molecules/chat/message/DeleteMessageAction";

interface DeleteMessageModalProps {
  handleDeleteMessage: () => void;
}

export const DeleteMessageModal = ({
  handleDeleteMessage,
}: DeleteMessageModalProps) => (
  <ActionModal
    title={<TrashIcon className="size-3.5" />}
    ActionComponent={DeleteMessageAction}
    actionProps={{ handleDeleteMessage }}
  />
);

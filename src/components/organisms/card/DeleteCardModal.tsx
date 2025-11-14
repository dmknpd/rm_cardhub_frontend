import { TrashIcon } from "@heroicons/react/24/outline";

import { ActionModal } from "../ActionModal";
import { DeleteCardAction } from "../../molecules/card/DeleteCardAction";

interface DeleteCardModalProps {
  cardId: number;
}

export const DeleteCardModal = ({ cardId }: DeleteCardModalProps) => (
  <ActionModal
    title={<TrashIcon className="h-5 w-5" />}
    ActionComponent={DeleteCardAction}
    actionProps={{ cardId }}
  />
);

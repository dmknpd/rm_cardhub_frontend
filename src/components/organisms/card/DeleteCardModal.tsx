import { TrashIcon } from "@heroicons/react/24/outline";

import { ActionModal } from "../ActionModal";
import type { Card } from "../../../types/card/card.type";
import { DeleteCardAction } from "../../molecules/card/DeleteCardAction";

interface DeleteCardModalProps {
  card: Card;
}

export const DeleteCardModal = ({ card }: DeleteCardModalProps) => (
  <ActionModal
    title={<TrashIcon className="h-5 w-5" />}
    ActionComponent={DeleteCardAction}
    actionProps={{ card }}
  />
);

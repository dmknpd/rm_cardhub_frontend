import { PencilIcon } from "@heroicons/react/24/outline";

import { ActionModal } from "../ActionModal";
import type { Card } from "../../../types/card/card.type";
import { EditCardForm } from "../../molecules/card/EditCardForm";

interface EditCardModalProps {
  card: Card;
}

export const EditCardModal = ({ card }: EditCardModalProps) => (
  <ActionModal
    title={<PencilIcon className="h-5 w-5" />}
    ActionComponent={EditCardForm}
    actionProps={{ card }}
  />
);

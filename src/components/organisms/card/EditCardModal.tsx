import { PencilIcon } from "@heroicons/react/24/outline";

import { EditEntityModal } from "../EditEntityModal";
import type { Card } from "../../../types/card/card.type";
import { EditCardForm } from "../../molecules/card/EditCardForm";

interface EditCardModalProps {
  card: Card;
}

export const EditCardModal = ({ card }: EditCardModalProps) => (
  <EditEntityModal
    title={<PencilIcon className="h-5 w-5" />}
    FormComponent={EditCardForm}
    formProps={{ card }}
  />
);

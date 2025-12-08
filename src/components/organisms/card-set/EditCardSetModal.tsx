import { PencilIcon } from "@heroicons/react/24/outline";

import { ActionModal } from "../ActionModal";
import type { CardSet } from "../../../types/card-set/card-set.type";
import { EditCardSetForm } from "../../molecules/card-set/EditCardSetForm";

interface EditCardSetModalProps {
  cardSet: CardSet;
}

export const EditCardSetModal = ({ cardSet }: EditCardSetModalProps) => (
  <ActionModal
    title={<PencilIcon className="h-5 w-5" />}
    ActionComponent={EditCardSetForm}
    actionProps={{ cardSet }}
  />
);

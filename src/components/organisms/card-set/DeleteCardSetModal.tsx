import { TrashIcon } from "@heroicons/react/24/outline";

import { ActionModal } from "../ActionModal";
import type { CardSet } from "../../../types/card-set/card-set.type";
import { DeleteCardSetAction } from "../../molecules/card-set/DeleteCardSetAction";

interface DeleteCardSetModalProps {
  cardSet: CardSet;
}

export const DeleteCardSetModal = ({ cardSet }: DeleteCardSetModalProps) => (
  <ActionModal
    title={<TrashIcon className="h-5 w-5" />}
    ActionComponent={DeleteCardSetAction}
    actionProps={{ cardSet }}
  />
);

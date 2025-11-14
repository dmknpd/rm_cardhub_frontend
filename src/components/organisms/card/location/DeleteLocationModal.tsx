import { TrashIcon } from "@heroicons/react/24/outline";

import { ActionModal } from "../../ActionModal";
import { DeleteLocationAction } from "../../../molecules/card/location/DeleteLocationAction";

interface DeleteLocationModalProps {
  locationId: number;
}

export const DeleteLocationModal = ({
  locationId,
}: DeleteLocationModalProps) => (
  <ActionModal
    title={<TrashIcon className="h-5 w-5" />}
    ActionComponent={DeleteLocationAction}
    actionProps={{ locationId }}
  />
);

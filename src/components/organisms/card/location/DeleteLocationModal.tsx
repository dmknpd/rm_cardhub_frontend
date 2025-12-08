import { TrashIcon } from "@heroicons/react/24/outline";

import { ActionModal } from "../../ActionModal";
import { DeleteLocationAction } from "../../../molecules/card/location/DeleteLocationAction";
import type { Location } from "../../../../types/card/card.type";

interface DeleteLocationModalProps {
  location: Location;
}

export const DeleteLocationModal = ({ location }: DeleteLocationModalProps) => (
  <ActionModal
    title={<TrashIcon className="h-5 w-5" />}
    ActionComponent={DeleteLocationAction}
    actionProps={{ location }}
  />
);

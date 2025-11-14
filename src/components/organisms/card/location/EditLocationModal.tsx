import { PencilIcon } from "@heroicons/react/24/outline";

import { ActionModal } from "../../ActionModal";
import { EditLocationForm } from "../../../molecules/card/location/EditLocationForm";
import type { Location } from "../../../../types/card/card.type";

interface EditLocationModalProps {
  location: Location;
}

export const EditLocationModal = ({ location }: EditLocationModalProps) => (
  <ActionModal
    title={<PencilIcon className="h-5 w-5" />}
    ActionComponent={EditLocationForm}
    actionProps={{ location }}
  />
);

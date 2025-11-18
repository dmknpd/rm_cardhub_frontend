import { Cog6ToothIcon } from "@heroicons/react/24/outline";

import { ActionModal } from "../ActionModal";
import { SetCardLocationForm } from "../../molecules/card/SetCardLocationForm";
import type { Location } from "../../../types/card/card.type";

interface SetCardLocationModalProps {
  cardId: number;
  location?: Location;
  variant?: "accent" | "header" | "danger" | "neutral";
}

export const SetCardLocationModal = ({
  cardId,
  location,
  variant,
}: SetCardLocationModalProps) => (
  <ActionModal
    title={variant ? "Add Location" : <Cog6ToothIcon className="h-4" />}
    ActionComponent={SetCardLocationForm}
    actionProps={{ cardId, location }}
    variant={variant}
  />
);

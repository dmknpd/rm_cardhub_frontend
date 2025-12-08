import { Cog6ToothIcon } from "@heroicons/react/24/outline";

import { ActionModal } from "../ActionModal";
import type { Episode } from "../../../types/card/card.type";
import type { ButtonVariant } from "../../atoms/Button";
import { SetCardEpisodesForm } from "../../molecules/card/SetCardEpisodesForm";

interface SetCardEpisodesModalProps extends ButtonVariant {
  cardId: number;
  episodes?: Episode[];
}

export const SetCardEpisodesModal = ({
  cardId,
  episodes,
  variant,
}: SetCardEpisodesModalProps) => (
  <ActionModal
    title={variant ? "Add Episodes" : <Cog6ToothIcon className="h-4" />}
    ActionComponent={SetCardEpisodesForm}
    actionProps={{ cardId, episodes }}
    variant={variant}
  />
);

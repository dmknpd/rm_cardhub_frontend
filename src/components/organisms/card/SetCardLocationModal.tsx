import { Cog6ToothIcon } from "@heroicons/react/24/outline";

import { ActionModal } from "../ActionModal";
import { SetCardLocationForm } from "../../molecules/card/SetCardLocationForm";
import type { Location } from "../../../types/card/card.type";
import type { ButtonVariant } from "../../atoms/Button";
import { useI18n } from "../../../hooks/i18n/useI18n";

interface SetCardLocationModalProps extends ButtonVariant {
  cardId: number;
  location?: Location;
}

export const SetCardLocationModal = ({
  cardId,
  location,
  variant,
}: SetCardLocationModalProps) => {
  const { t } = useI18n();

  return (
    <ActionModal
      title={
        variant ? t("locations.addLocation") : <Cog6ToothIcon className="h-4" />
      }
      ActionComponent={SetCardLocationForm}
      actionProps={{ cardId, location }}
      variant={variant}
    />
  );
};

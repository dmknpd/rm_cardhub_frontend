import { useI18n } from "../../../../hooks/i18n/useI18n";
import { CreateLocationForm } from "../../../molecules/card/location/CreateLocationForm";
import { ActionModal } from "../../ActionModal";

export const CreateLocationModal = () => {
  const { t } = useI18n();

  return (
    <div>
      <ActionModal
        title={t("locations.createLocation")}
        variant="accent"
        ActionComponent={CreateLocationForm}
      />
    </div>
  );
};

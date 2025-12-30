import { InfoField } from "../../../atoms/InfoField";
import type { Location } from "../../../../types/card/card.type";
import { InfoContainer } from "../../../molecules/InfoContainer";
import { SetCardLocationModal } from "../SetCardLocationModal";
import { useI18n } from "../../../../hooks/i18n/useI18n";

interface LocationInfoProps {
  cardId: number;
  location?: Location;
}

export const LocationInfo = ({ cardId, location }: LocationInfoProps) => {
  const { t } = useI18n();

  return (
    <InfoContainer
      title={t("locations.single")}
      actions={
        location && <SetCardLocationModal cardId={cardId} location={location} />
      }
    >
      {location ? (
        <div className="space-y-4">
          <InfoField label={t("locations.form.name")} value={location.name} />

          <InfoField label={t("locations.form.type")} value={location.type} />

          <InfoField
            label={t("locations.form.dimension")}
            value={location.dimension}
          />
        </div>
      ) : (
        <SetCardLocationModal
          variant="accent"
          cardId={cardId}
          location={location}
        />
      )}
    </InfoContainer>
  );
};

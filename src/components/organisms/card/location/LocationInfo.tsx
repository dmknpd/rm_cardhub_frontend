import { InfoField } from "../../../atoms/InfoField";
import type { Location } from "../../../../types/card/card.type";
import { InfoContainer } from "../../../molecules/InfoContainer";
import { SetCardLocationModal } from "../SetCardLocationModal";

interface LocationInfoProps {
  cardId: number;
  location?: Location;
}

export const LocationInfo = ({ cardId, location }: LocationInfoProps) => (
  <InfoContainer
    title="Location"
    actions={location && <SetCardLocationModal cardId={cardId} />}
  >
    {location ? (
      <div className="space-y-4">
        <InfoField label="Name" value={location.name} />

        <InfoField label="Type" value={location.type} />

        <InfoField label="Dimension" value={location.dimension} />
      </div>
    ) : (
      <SetCardLocationModal variant="accent" cardId={cardId} />
    )}
  </InfoContainer>
);

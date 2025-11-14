import { InfoField } from "../../../atoms/InfoField";
import type { Location } from "../../../../types/card/card.type";
import { Button } from "../../../atoms/Button";
import { InfoContainer } from "../../../molecules/InfoContainer";

interface LocationInfoProps {
  location?: Location;
}

export const LocationInfo = ({ location }: LocationInfoProps) => (
  <InfoContainer title="Location">
    {location ? (
      <div className="space-y-4">
        <InfoField label="Name" value={location.name} />

        <InfoField label="Type" value={location.type} />

        <InfoField label="Dimension" value={location.dimension} />
      </div>
    ) : (
      <Button>Add Location</Button>
    )}
  </InfoContainer>
);

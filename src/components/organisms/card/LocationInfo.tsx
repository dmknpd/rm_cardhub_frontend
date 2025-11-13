import { InfoField } from "../../atoms/InfoField";
import type { Location } from "../../../types/card/card.type";
import { Button } from "../../atoms/Button";

interface LocationInfoProps {
  location?: Location;
}

export const LocationInfo = ({ location }: LocationInfoProps) => (
  <div className="max-w-xl w-full bg-gray-800 rounded-lg shadow-lg p-6">
    <div className="flex justify-between">
      <h1 className="text-2xl font-semibold mb-6">Location</h1>
    </div>

    {location ? (
      <div className="space-y-4">
        <InfoField label="Name" value={location.name} />

        <InfoField label="Type" value={location.type} />

        <InfoField label="Dimension" value={location.dimension} />
      </div>
    ) : (
      <Button>Add Location</Button>
    )}
  </div>
);

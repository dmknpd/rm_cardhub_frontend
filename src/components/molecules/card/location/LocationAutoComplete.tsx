import { useState } from "react";
import { useController, type Control } from "react-hook-form";
import { Autocomplete } from "../../AutoComplete";
import { useGetLocationsPaginatedQuery } from "../../../../services/api/card/location/location.api";
import { type Location } from "../../../../types/card/card.type";
import { type SetCardLocationFormData } from "../../../../services/validation/card/set-card-location.schema";

interface LocationAutocompleteProps {
  control: Control<SetCardLocationFormData>;
  name: "locationId";
  initialLocation?: Location;
}

export const LocationAutocomplete = ({
  control,
  name,
  initialLocation,
}: LocationAutocompleteProps) => {
  const [search, setSearch] = useState(initialLocation?.name || "");

  const {
    field: { onChange },
    fieldState: { error },
  } = useController({
    name,
    control,
  });

  const { data, isFetching } = useGetLocationsPaginatedQuery(
    { search, orderDir: "ASC" },
    { skip: search.length < 2 }
  );

  const locations = data?.data || [];

  const handleSelect = (location: Location) => {
    setSearch(location.name);
    onChange(location.id);
  };

  return (
    <Autocomplete
      label="Location"
      search={search}
      options={locations}
      onChange={setSearch}
      onSelect={handleSelect}
      isLoading={isFetching}
      error={error}
      optionKey="name"
    />
  );
};

import { useState } from "react";
import { Autocomplete } from "../../AutoComplete";
import { type FieldError } from "react-hook-form";
import { useGetLocationsPaginatedQuery } from "../../../../services/api/card/location/location.api";

interface LocationAutocompleteProps {
  error?: FieldError;
}

export const LocationAutocomplete = ({
  error,
  ...props
}: LocationAutocompleteProps) => {
  const [searchQuery, setSearchQuery] = useState("");

  const { data, isFetching } = useGetLocationsPaginatedQuery(
    { search: searchQuery },
    {
      skip: searchQuery.length < 3,
    }
  );

  const locations = data?.data || [];

  const locationOptions = locations.map((location) => location.name);

  const handleSelect = (name: string) => {
    const location = locations.find((l) => l.name === name);
    if (location) {
      setSearchQuery(name);
    }
  };

  return (
    <Autocomplete
      label="Location"
      options={locationOptions}
      error={error}
      onSelect={handleSelect}
      onInputChange={setSearchQuery}
      isLoading={isFetching}
      {...props}
    />
  );
};

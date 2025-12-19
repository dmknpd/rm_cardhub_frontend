import type { Filters } from "../../types/pagination.type";
import { FilterList, type FilterOption } from "./FilterList";

interface FiltersBlockProps {
  filterOptions: FilterOption[];
  filters: Filters;
  setFilters: (filters: Record<string, string[]>) => void;
}

export const FiltersBlock = ({
  filterOptions,
  filters,
  setFilters,
}: FiltersBlockProps) => {
  const handleCheckboxChange = (
    filterLabel: string,
    value: string,
    checked: boolean
  ) => {
    const prevValues = filters[filterLabel] || [];

    let newValues: string[];
    if (checked) {
      newValues = [...prevValues, value];
    } else {
      newValues = prevValues.filter((v) => v !== value);
    }

    const newFilters = { ...filters };

    if (newValues.length > 0) {
      newFilters[filterLabel] = newValues;
    } else {
      delete newFilters[filterLabel];
    }

    setFilters(newFilters);
  };

  return (
    <ul className="space-y-6 flex flex-col gap-4">
      {filterOptions.map((option) => (
        <li key={option.label}>
          <FilterList
            filters={filters}
            filterOption={option}
            handleCheckboxChange={handleCheckboxChange}
          />
        </li>
      ))}
    </ul>
  );
};

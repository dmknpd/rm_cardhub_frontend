import type { ChangeEvent } from "react";
import type { Filters } from "../../types/pagination.type";

interface FilterOption {
  label: string;
  options: string[];
}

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
    <div className="space-y-6">
      {filterOptions.map(({ label, options }) => (
        <div key={label}>
          <h3 className="font-semibold mb-2">{label}</h3>
          <div className="flex flex-col space-y-1">
            {options.map((option) => (
              <label key={option} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={filters[label]?.includes(option) || false}
                  onChange={(e: ChangeEvent<HTMLInputElement>) =>
                    handleCheckboxChange(label, option, e.target.checked)
                  }
                  className="form-checkbox"
                />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

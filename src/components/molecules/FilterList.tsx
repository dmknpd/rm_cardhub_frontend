import type { ChangeEvent } from "react";
import type { Filters } from "../../types/pagination.type";
import { FilterListItem } from "../atoms/FilterListItem";

export interface FilterOption {
  label: string;
  value: string;
  options: string[];
}

interface FilterListProps {
  filterOption: FilterOption;
  filters: Filters;
  handleCheckboxChange: (
    filterLabel: string,
    value: string,
    checked: boolean
  ) => void;
}

export const FilterList = ({
  filterOption,
  filters,
  handleCheckboxChange,
}: FilterListProps) => {
  const { label, value, options } = filterOption;

  return (
    <>
      <h3 className="font-semibold mb-2 text-lg">{label}</h3>
      <ul className="grid grid-cols-1 gap-2 max-[500px]:grid-cols-2">
        {options.map((option) => {
          const isChecked = filters[value]?.includes(option) || false;

          return (
            <li key={option}>
              <FilterListItem
                option={option}
                isChecked={isChecked}
                onCheck={(e: ChangeEvent<HTMLInputElement>) =>
                  handleCheckboxChange(value, option, e.target.checked)
                }
              />
            </li>
          );
        })}
      </ul>
    </>
  );
};

import { SortSelect } from "../SortSelect";
import type { SelectOption } from "../../atoms/Select";

interface CardSortSelectProps {
  options?: SelectOption[];
  sortBy: string;
  sortDir: "ASC" | "DESC";
  setSortBy: (value: string) => void;
  setSortDir: (value: "ASC" | "DESC") => void;
}

export const CardSortSelect = ({
  options = [],
  sortBy,
  sortDir,
  setSortBy,
  setSortDir,
}: CardSortSelectProps) => {
  const sortOptions = [
    { label: "Rarity (Common → Legendary)", value: "rarity.ASC" },
    { label: "Rarity (Legendary → Common)", value: "rarity.DESC" },
  ];

  const mergedOptions = [...options, ...sortOptions];

  return (
    <SortSelect
      options={mergedOptions}
      sortBy={sortBy}
      setSortBy={setSortBy}
      sortDir={sortDir}
      setSortDir={setSortDir}
    />
  );
};

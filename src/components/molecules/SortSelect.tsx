import type { ChangeEvent } from "react";
import { Select, type SelectOption } from "../atoms/Select";

interface SortSelectProps {
  options?: SelectOption[];
  sortBy: string;
  sortDir: "ASC" | "DESC";
  setSortBy: (value: string) => void;
  setSortDir: (value: "ASC" | "DESC") => void;
}

export const SortSelect = ({
  options = [],
  sortBy,
  sortDir,
  setSortBy,
  setSortDir,
}: SortSelectProps) => {
  const baseSortOptions = [
    { label: "Name (A-Z)", value: "name.ASC" },
    { label: "Name (Z-A)", value: "name.DESC" },

    { label: "Oldest first", value: "created_at.ASC" },
    { label: "Newest first", value: "created_at.DESC" },
  ];

  const mergedOptions = [
    ...baseSortOptions,
    ...options.filter(
      (option) => !baseSortOptions.some((base) => base.label === option.label)
    ),
  ];

  const handleSelect = (value: string) => {
    const [by, dir] = value.split(".");
    setSortBy(by);

    if (dir === "ASC" || dir === "DESC") {
      setSortDir(dir);
    } else {
      console.warn("Unknown sort direction:", dir);
    }
  };

  const baseValue = sortBy + "." + sortDir;

  return (
    <Select
      options={mergedOptions}
      value={baseValue}
      onChange={(e: ChangeEvent<HTMLSelectElement>) =>
        handleSelect(e.target.value)
      }
    />
  );
};

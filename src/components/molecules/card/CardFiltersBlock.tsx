import type { Filters } from "../../../types/pagination.type";
import { FiltersBlock } from "../FiltersBlock";
import { type FilterOption } from "../FilterList";
import {
  CardRarityEnum,
  CharacterTypeEnum,
} from "../../../types/card/card.type";

interface CardFiltersBlockProps {
  filterOptions?: FilterOption[];
  filters: Filters;
  setFilters: (filters: Record<string, string[]>) => void;
}

export const CardFiltersBlock = ({
  filterOptions = [],
  filters,
  setFilters,
}: CardFiltersBlockProps) => {
  const cardOptions = [
    { label: "Rarity", value: "rarity", options: CardRarityEnum },
    {
      label: "Character Type",
      value: "character_type",
      options: CharacterTypeEnum,
    },
  ];

  const mergedOptions = [...filterOptions, ...cardOptions];

  return (
    <FiltersBlock
      filterOptions={mergedOptions}
      filters={filters}
      setFilters={setFilters}
    />
  );
};

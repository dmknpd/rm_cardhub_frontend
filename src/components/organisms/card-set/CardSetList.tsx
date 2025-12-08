import { Pagination } from "../../molecules/Pagination";
import type { CardSet } from "../../../types/card-set/card-set.type";
import { CardSetListItem } from "./CardSetItem";

interface CardSetListProps {
  cardSets: CardSet[];
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const CardSetList = ({
  cardSets,
  currentPage,
  totalPages,
  onPageChange,
}: CardSetListProps) => {
  return (
    <div className="space-y-8">
      <ul className="grid grid-cols-2 max-[480px]:mx-auto max-[480px]:grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 justify-items-center">
        {cardSets.map((cardSet) => (
          <li key={cardSet.id}>
            <CardSetListItem cardSet={cardSet} />
          </li>
        ))}
      </ul>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
      />
    </div>
  );
};

import { CardListItem } from "./CardListItem";
import { Pagination } from "../../molecules/Pagination";
import type { Card } from "../../../types/card/card.type";

interface CardListProps {
  cards: Card[];
  currentPage?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
}

export const CardList = ({
  cards,
  currentPage,
  totalPages,
  onPageChange,
}: CardListProps) => {
  const isPaginated = currentPage && totalPages && onPageChange;

  return (
    <div className="space-y-8">
      <ul className="grid grid-cols-2 max-[540px]:mx-auto max-[540px]:grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 justify-items-center">
        {cards.map((card) => (
          <CardListItem card={card} key={card.id} />
        ))}
      </ul>

      {isPaginated && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={onPageChange}
        />
      )}
    </div>
  );
};

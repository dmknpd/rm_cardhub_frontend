import { CardListItem } from "./CardListItem";
import { Pagination } from "../../molecules/Pagination";
import type { Card } from "../../../types/card/card.type";

interface CardListProps {
  cards: Card[];
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const CardList = ({
  cards,
  currentPage,
  totalPages,
  onPageChange,
}: CardListProps) => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-center md:text-left">All Cards</h2>

      <ul className="grid grid-cols-2 max-[480px]:mx-auto max-[480px]:grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {cards.map((card) => (
          <CardListItem card={card} key={card.id} />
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

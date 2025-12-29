import { CardListItem } from "./CardListItem";
import { Pagination } from "../../molecules/Pagination";
import type { Card } from "../../../types/card/card.type";
import { useI18n } from "../../../hooks/i18n/useI18n";
import { CardItem } from "./CardItem";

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
  const { t } = useI18n();

  const isPaginated = !!(currentPage && totalPages && onPageChange);
  const isEmpty = cards.length === 0;

  return (
    <div className="space-y-8 w-full">
      {isEmpty ? (
        <div className="text-center text-gray-400 py-12">
          {t("errors.nothingFound")}
        </div>
      ) : (
        <ul className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6 justify-items-center">
          {cards.map((card) => (
            <CardListItem linkTo={`/cards/${card.id}`} key={card.id}>
              <CardItem card={card} />
            </CardListItem>
          ))}
        </ul>
      )}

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

import { CardListItem } from "../../card/CardListItem";
import { Pagination } from "../../../molecules/Pagination";
import { useI18n } from "../../../../hooks/i18n/useI18n";
import type { UserCard } from "../../../../types/user/user-card/user-card.type";
import { CardItem } from "../../card/CardItem";
import { DeleteUserCardModal } from "./DeleteUserCardModal";
import type { User } from "../../../../types/user/user.type";

interface UserCardListProps {
  user: User;
  userCards: UserCard[];
  currentPage?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
}

export const UserCardList = ({
  user,
  userCards,
  currentPage,
  totalPages,
  onPageChange,
}: UserCardListProps) => {
  const { t } = useI18n();

  const isPaginated = !!(currentPage && totalPages && onPageChange);
  const isEmpty = userCards.length === 0;

  return (
    <div className="space-y-8 w-full">
      {isEmpty ? (
        <div className="text-center text-gray-400 py-12">
          {t("errors.nothingFound")}
        </div>
      ) : (
        <ul className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6 justify-items-center">
          {userCards.map((userCard) => {
            const card = { ...userCard.card, created_at: userCard.obtained_at };

            return (
              <CardListItem linkTo={`/cards/${card.id}`} key={card.id}>
                <div className="relative group">
                  <CardItem card={card} />

                  <div
                    className="
        absolute -top-5 -right-5
        opacity-0
        group-hover:opacity-100
        transition-opacity
        duration-200
        z-20
      "
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                    }}
                  >
                    <DeleteUserCardModal user={user} userCard={userCard} />
                  </div>
                </div>
              </CardListItem>
            );
          })}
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

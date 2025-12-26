import type { BaseTable } from "../../../types/Table.type";
import { Pagination } from "../../molecules/Pagination";
import type { CardSet } from "../../../types/card-set/card-set.type";

import { Table } from "../Table";
import { DeleteCardSetModal } from "./DeleteCardSetModal";
import { EditCardSetModal } from "./EditCardSetModal";
import { useNavigate } from "react-router-dom";
import { useI18n } from "../../../hooks/i18n/useI18n";

interface CardSetTable extends BaseTable {
  cardSets: CardSet[];
}

export const CardSetTable = ({
  cardSets,
  isAdmin,
  currentPage,
  totalPages,
  onPageChange,
}: CardSetTable) => {
  const { t } = useI18n();

  const navigate = useNavigate();

  const isEmpty = cardSets.length === 0;

  const handleClick = (cardSetId: number) => {
    navigate(`/card-sets/${cardSetId}`);
  };

  return (
    <div className="flex flex-col gap-4">
      <Table
        columns={[t("cardSets.form.name"), t("cardSets.form.bonusRating")]}
        isAdmin={isAdmin}
        withActions
      >
        {isEmpty ? (
          <tr>
            <td
              colSpan={isAdmin ? 4 : 2}
              className="text-center text-gray-400 py-8"
            >
              {t("errors.nothingFound")}
            </td>
          </tr>
        ) : (
          cardSets.map((cardSet) => (
            <tr
              key={cardSet.id}
              className="hover:bg-turquoise-500/10 light:hover:bg-turquoise-500/30 light:border-black/30 transition-colors duration-200 cursor-pointer"
            >
              <td onClick={() => handleClick(cardSet.id)}>{cardSet.name}</td>
              <td onClick={() => handleClick(cardSet.id)}>
                {cardSet.bonus_rating}
              </td>

              {isAdmin && (
                <>
                  <td>
                    <EditCardSetModal cardSet={cardSet} />
                  </td>
                  <td>
                    <DeleteCardSetModal cardSet={cardSet} />
                  </td>
                </>
              )}
            </tr>
          ))
        )}
      </Table>

      <div className="flex justify-center mt-2">
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={onPageChange}
        />
      </div>
    </div>
  );
};

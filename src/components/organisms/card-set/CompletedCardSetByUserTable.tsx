import { useI18n } from "../../../hooks/i18n/useI18n";
import type { CardSet } from "../../../types/card-set/card-set.type";

import { Table } from "../Table";
import { useNavigate } from "react-router-dom";

interface CompletedCardSetByUserTable {
  cardSets: CardSet[];
}

export const CompletedCardSetByUserTable = ({
  cardSets,
}: CompletedCardSetByUserTable) => {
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
      >
        {isEmpty ? (
          <tr>
            <td colSpan={2} className="text-center text-gray-400 py-8">
              {t("errors.nothingFound")}
            </td>
          </tr>
        ) : (
          cardSets.map((cardSet) => (
            <tr
              key={cardSet.id}
              onClick={() => handleClick(cardSet.id)}
              className="hover:bg-turquoise-500/10 transition-colors duration-200 cursor-pointer"
            >
              <td>{cardSet.name}</td>
              <td>{cardSet.bonus_rating}</td>
            </tr>
          ))
        )}
      </Table>
    </div>
  );
};

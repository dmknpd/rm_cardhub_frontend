import type { BaseTable } from "../../../types/Table.type";
import { Pagination } from "../../molecules/Pagination";
import type { CardSet } from "../../../types/card-set/card-set.type";

import { Table } from "../Table";
import { DeleteCardSetModal } from "./DeleteCardSetModal";
import { EditCardSetModal } from "./EditCardSetModal";
import { useNavigate } from "react-router-dom";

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
  const navigate = useNavigate();

  const isEmpty = cardSets.length === 0;

  const handleClick = (cardSetId: number) => {
    navigate(`/card-sets/${cardSetId}`);
  };

  return (
    <div className="flex flex-col gap-4">
      <Table
        columns={["Id", "Name", "Bonus Rating"]}
        isAdmin={isAdmin}
        withActions
      >
        {isEmpty ? (
          <tr>
            <td
              colSpan={isAdmin ? 5 : 3}
              className="text-center text-gray-400 py-8"
            >
              Nothing found
            </td>
          </tr>
        ) : (
          cardSets.map((cardSet) => (
            <tr
              key={cardSet.id}
              className="hover:bg-turquoise-500/10 transition-colors duration-200 cursor-pointer"
            >
              <td onClick={() => handleClick(cardSet.id)}>{cardSet.id}</td>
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

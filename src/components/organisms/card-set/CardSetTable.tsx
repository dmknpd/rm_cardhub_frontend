import type { BaseTable } from "../../../types/Table.type";
import { Pagination } from "../../molecules/Pagination";
import type { CardSet } from "../../../types/card-set/card-set.type";

import { Table } from "../Table";
import { DeleteCardSetModal } from "./DeleteCardSetModal";
import { EditCardSetModal } from "./EditCardSetModal";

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
  return (
    <div className="flex flex-col gap-4">
      <Table
        columns={["Id", "Name", "Bonus Rating"]}
        isAdmin={isAdmin}
        withActions
      >
        {cardSets.map((cardSet) => (
          <tr
            key={cardSet.id}
            className="hover:bg-turquoise-500/10 transition-colors duration-200"
          >
            <td>{cardSet.id}</td>
            <td>{cardSet.name}</td>
            <td>{cardSet.bonus_rating}</td>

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
        ))}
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

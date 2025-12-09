import type { CardSet } from "../../../types/card-set/card-set.type";

import { Table } from "../Table";
import { useNavigate } from "react-router-dom";

interface CompletedCardSetByUserTable {
  cardSets: CardSet[];
}

export const CompletedCardSetByUserTable = ({
  cardSets,
}: CompletedCardSetByUserTable) => {
  const navigate = useNavigate();

  const handleClick = (cardSetId: number) => {
    navigate(`/card-sets/${cardSetId}`);
  };

  return (
    <div className="flex flex-col gap-4">
      <Table columns={["Id", "Name", "Bonus Rating"]}>
        {cardSets.map((cardSet) => (
          <tr
            key={cardSet.id}
            onClick={() => handleClick(cardSet.id)}
            className="hover:bg-turquoise-500/10 transition-colors duration-200 cursor-pointer"
          >
            <td>{cardSet.id}</td>
            <td>{cardSet.name}</td>
            <td>{cardSet.bonus_rating}</td>
          </tr>
        ))}
      </Table>
    </div>
  );
};

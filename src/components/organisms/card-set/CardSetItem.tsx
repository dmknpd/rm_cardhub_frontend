import { NavLink } from "react-router-dom";
import type { CardSet } from "../../../types/card-set/card-set.type";

interface CardSetListItemProps {
  cardSet: CardSet;
}

export const CardSetListItem = ({ cardSet }: CardSetListItemProps) => {
  return (
    <li className="list-none w-fit transition-all duration-300 hover:scale-105">
      <NavLink to={`/card-sets/${cardSet.id}`}>
        <div>{cardSet.name}</div>
      </NavLink>
    </li>
  );
};

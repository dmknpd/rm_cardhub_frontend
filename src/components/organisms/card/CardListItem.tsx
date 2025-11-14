import { NavLink } from "react-router-dom";
import { CardItem, type CardItemProps } from "./CardItem";

export const CardListItem = ({ card }: CardItemProps) => {
  return (
    <li className="list-none w-fit transition-all duration-300 hover:scale-105">
      <NavLink to={`/cards/${card.id}`}>
        <CardItem card={card} />
      </NavLink>
    </li>
  );
};

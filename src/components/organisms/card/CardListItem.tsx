import { NavLink } from "react-router-dom";
import type { ChildrenProps } from "../../../types/ChildrenProps.types";

interface CardListItemProps extends ChildrenProps {
  linkTo: string;
}

export const CardListItem = ({ linkTo, children }: CardListItemProps) => {
  return (
    <li className="list-none transition-all duration-300 hover:scale-105">
      <NavLink to={linkTo}>{children}</NavLink>
    </li>
  );
};

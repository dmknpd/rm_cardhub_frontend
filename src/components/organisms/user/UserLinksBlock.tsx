import { NavLink } from "react-router-dom";
import { InfoContainer } from "../../molecules/InfoContainer";

interface UserLinksBlockProps {
  userId: number;
}

export const UserLinksBlock = ({ userId }: UserLinksBlockProps) => {
  return (
    <InfoContainer title="Links" className="mx-auto space-x-4">
      <NavLink
        to={`/users/${userId}/cards`}
        className="rounded-md px-3 py-2 text-md font-medium transition-colors duration-200 bg-turquoise-600 hover:bg-turquoise-500 text-white"
      >
        Cards
      </NavLink>
      <NavLink
        to={`/users/${userId}/card-sets`}
        className="rounded-md px-3 py-2 text-md font-medium transition-colors duration-200 bg-turquoise-600 hover:bg-turquoise-500 text-white"
      >
        Card Sets
      </NavLink>
    </InfoContainer>
  );
};

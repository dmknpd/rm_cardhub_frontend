import { BellIcon } from "@heroicons/react/24/outline";
import { NavItem } from "../NavItem";

export const NotificationButton = () => {
  return (
    <NavItem to="/notifications">
      <BellIcon className="size-4.5" />
    </NavItem>
  );
};

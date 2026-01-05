import { BellIcon as BellIconOutline } from "@heroicons/react/24/outline";
import { BellIcon as BellIconSolid } from "@heroicons/react/24/solid";
import { NavItem } from "../NavItem";
import { Button } from "../../atoms/Button";

interface NotificationButtonProps {
  unRead: number;
  isOpen: boolean;
  setIsOpen: (value: boolean) => void;
}

export const NotificationButton = ({
  unRead,
  isOpen,
  setIsOpen,
}: NotificationButtonProps) => {
  return (
    <>
      {/* Desktop */}
      <div className="hidden md:flex indicator relative">
        {unRead > 0 && (
          <span className="indicator-item badge badge-accent badge-xs absolute top-1 right-1 px-1 light:text-white">
            {unRead}
          </span>
        )}
        <Button
          className="hidden md:flex"
          variant="header"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <BellIconSolid className="size-5" />
          ) : (
            <BellIconOutline className="size-5" />
          )}
        </Button>
      </div>

      {/* Mobile */}
      <div className="md:hidden indicator relative flex">
        {unRead > 0 && (
          <span className="indicator-item badge badge-accent badge-xs absolute top-1 right-1 px-1 light:text-white">
            {unRead}
          </span>
        )}

        <NavItem to="/notifications" className="md:hidden">
          <BellIconOutline className="size-5" />
        </NavItem>
      </div>
    </>
  );
};

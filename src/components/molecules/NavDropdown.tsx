import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { NavItem } from "./NavItem";

interface NavDropdownProps {
  title: string;
  to: string;
  items: { name: string; to: string }[];
}

export const NavDropdown = ({ title, to, items }: NavDropdownProps) => {
  return (
    <div className="relative group h-full flex items-center">
      <NavItem
        to={to}
        className="group-hover:bg-white/10 flex items-center gap-1"
      >
        {title}
        <ChevronDownIcon className="size-2 lg:size-3" />
      </NavItem>

      <div className="absolute left-0 top-full pt-2 w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-left z-50">
        <div className="bg-gray-800 border border-gray-700 light:bg-neutral-50 light:border-neutral-200 rounded-md shadow-xl overflow-hidden flex flex-col py-1">
          {items.map((subItem) => (
            <NavItem key={subItem.to} to={subItem.to}>
              {subItem.name}
            </NavItem>
          ))}
        </div>
      </div>
    </div>
  );
};

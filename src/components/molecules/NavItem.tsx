import clsx from "clsx";
import { NavLink } from "react-router-dom";
import type { ChildrenProps } from "../../types/ChildrenProps.types";

interface NavItemProps extends ChildrenProps {
  to: string;
  className?: string;
  onClick?: () => void;
}

export const NavItem = ({ to, onClick, children, className }: NavItemProps) => (
  <NavLink
    to={to}
    onClick={onClick}
    className={({ isActive }) =>
      clsx(
        "rounded-md px-2.5 py-2 text-sm lg:text-base font-medium transition-colors duration-200",
        isActive
          ? "bg-gray-950/50 light:bg-neutral-400/40"
          : "hover:bg-white/10 light:hover:bg-neutral-200",
        className
      )
    }
  >
    {children}
  </NavLink>
);

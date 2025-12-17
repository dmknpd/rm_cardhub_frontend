import { CircleStackIcon } from "@heroicons/react/24/outline";
import { useGetBalanceQuery } from "../../../services/api/user/user.api";
import { NavItem } from "../NavItem";
import clsx from "clsx";

interface UserBalanceProps {
  className?: string;
}

export const UserBalance = ({ className }: UserBalanceProps) => {
  const { data, isLoading } = useGetBalanceQuery();

  if (isLoading) return <div className="header_loader"></div>;

  const balance = data?.data?.balance;

  return (
    <NavItem to="/get-cp" className="mx-auto">
      <div
        className={clsx(
          "flex items-center gap-2 text-sm lg:text-base",
          className
        )}
      >
        <CircleStackIcon className="h-4" />
        {balance} CP
      </div>
    </NavItem>
  );
};

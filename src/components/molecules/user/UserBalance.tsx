import { CircleStackIcon } from "@heroicons/react/24/outline";
import { useGetBalanceQuery } from "../../../services/api/user/user.api";
import { NavItem } from "../NavItem";

export const UserBalance = () => {
  const { data, isLoading } = useGetBalanceQuery();

  if (isLoading) return <div className="header_loader"></div>;

  const balance = data?.data?.balance;

  return (
    <NavItem to="/get-cp">
      <div className="flex items-center gap-2">
        <CircleStackIcon className="h-4" />
        {balance} CP
      </div>
    </NavItem>
  );
};

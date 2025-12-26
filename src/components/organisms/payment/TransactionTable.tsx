import { Pagination } from "../../molecules/Pagination";
import type { BaseTable } from "../../../types/Table.type";
import { Table } from "../Table";
import { useNavigate } from "react-router-dom";
import type { Transaction } from "../../../types/payment/payment.type";
import clsx from "clsx";
import { useAuth } from "../../../hooks/auth/useAuth";
import { useI18n } from "../../../hooks/i18n/useI18n";

interface TransactionTable extends BaseTable {
  transactions: Transaction[];
}

export const TransactionTable = ({
  transactions,
  currentPage,
  totalPages,
  onPageChange,
}: TransactionTable) => {
  const { t } = useI18n();

  const { userId, login } = useAuth();
  const navigate = useNavigate();

  const getUserLabel = (userLogin?: string) => {
    if (!userLogin) return "";
    return userLogin === login
      ? `${userLogin} ${t("transactions.you")}`
      : userLogin;
  };

  return (
    <div className="flex flex-col gap-4">
      <Table
        columns={[
          t("transactions.type"),
          t("transactions.cp"),
          t("transactions.from"),
          t("transactions.to"),
          t("common.status"),
          t("common.createdAt"),
        ]}
      >
        {transactions.map((transaction) => {
          const isFailed =
            transaction.type === "deposit" &&
            transaction.payment?.status === "failed";

          const isPending =
            transaction.type === "deposit" &&
            transaction.payment?.status === "pending";

          const isNegative =
            transaction.type === "auction_payment" &&
            transaction.fromUser?.id === userId;

          const statusClass = clsx({
            "text-red-500": isFailed,
            "text-yellow-500": isPending,
            "text-green-500": !isFailed && !isPending,
          });

          const isAuction = transaction.type !== "deposit";

          const status = transaction.payment?.status || "completed";

          return (
            <tr
              key={transaction.id}
              className={clsx(
                "hover:bg-turquoise-500/10 light:hover:bg-turquoise-500/30 light:border-black/30 transition-colors duration-200",
                isAuction && "cursor-pointer"
              )}
            >
              {isAuction ? (
                <td
                  onClick={() =>
                    navigate(`/auctions/${transaction.auction?.id}`)
                  }
                  className="underline"
                >
                  {transaction.type}
                </td>
              ) : (
                <td>{transaction.type}</td>
              )}
              <td>
                {status === "completed" && transaction.type !== "auction_bid"
                  ? `${isNegative ? "-" : "+"} ${transaction.cp}`
                  : transaction.cp}
              </td>
              <td>{getUserLabel(transaction.fromUser?.login)}</td>
              <td>{getUserLabel(transaction.toUser?.login)}</td>
              <td className={clsx("uppercase", statusClass)}>{status}</td>
              <td>{`${new Date(
                transaction.created_at
              ).toLocaleTimeString()} ${new Date(
                transaction.created_at
              ).toLocaleDateString()}`}</td>
            </tr>
          );
        })}
      </Table>

      <div className="flex justify-center mt-2">
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={onPageChange}
        />
      </div>
    </div>
  );
};

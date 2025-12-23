import { Pagination } from "../../molecules/Pagination";
import type { BaseTable } from "../../../types/Table.type";
import { Table } from "../Table";
import { useNavigate } from "react-router-dom";
import type { Transaction } from "../../../types/payment/payment.type";
import clsx from "clsx";
import { useAuth } from "../../../hooks/auth/useAuth";

interface TransactionTable extends BaseTable {
  transactions: Transaction[];
}

export const TransactionTable = ({
  transactions,
  currentPage,
  totalPages,
  onPageChange,
}: TransactionTable) => {
  const { userId } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-4">
      <Table
        columns={["Id", "CP", "Type", "From", "To", "Status", "Created At"]}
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
                "hover:bg-turquoise-500/10 transition-colors duration-200",
                isAuction && "cursor-pointer"
              )}
            >
              <td>{transaction.id}</td>
              <td>
                {status === "completed" && transaction.type !== "auction_bid"
                  ? `${isNegative ? "-" : "+"} ${transaction.cp}`
                  : transaction.cp}
              </td>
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
              <td>{transaction.fromUser?.login || ""}</td>
              <td>{transaction.toUser?.login || ""}</td>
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

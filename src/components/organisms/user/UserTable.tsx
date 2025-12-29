import { Pagination } from "../../molecules/Pagination";
import type { BaseTable } from "../../../types/Table.type";
import type { User } from "../../../types/user/user.type";
import { Table } from "../Table";
import { useNavigate } from "react-router-dom";
import { useSocket } from "../../../hooks/websocket/useSocket";
import { useI18n } from "../../../hooks/i18n/useI18n";

interface UserTable extends BaseTable {
  users: User[];
}

export const UserTable = ({
  users,
  isAdmin,
  currentPage,
  totalPages,
  onPageChange,
}: UserTable) => {
  const { t } = useI18n();

  const navigate = useNavigate();
  const { onlineUsers } = useSocket();

  const isEmpty = users.length === 0;

  return (
    <div className="flex flex-col gap-4">
      <Table
        columns={[
          t("common.name"),
          t("users.form.rating"),
          t("users.form.role"),
          t("common.status"),
        ]}
        isAdmin={isAdmin}
      >
        {isEmpty ? (
          <tr>
            <td
              colSpan={4}
              className="text-center text-gray-400 light:text-black py-8"
            >
              {t("errors.nothingFound")}
            </td>
          </tr>
        ) : (
          users.map((user) => {
            const isOnline = onlineUsers.some((u) => u.userId === user.id);

            return (
              <tr
                key={user.id}
                className="hover:bg-turquoise-500/10 light:hover:bg-turquoise-500/30 light:border-black/30 transition-colors duration-200 cursor-pointer"
                onClick={() => navigate(`/users/${user.id}`)}
              >
                <td>{user.login}</td>
                <td>{user.rating}</td>
                <td>{user.role}</td>
                <td className={isOnline ? "text-green-500" : "text-gray-400"}>
                  {isOnline ? t("users.online") : t("users.offline")}
                </td>
              </tr>
            );
          })
        )}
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

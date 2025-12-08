import { Pagination } from "../../molecules/Pagination";
import type { BaseTable } from "../../../types/Table.type";
import type { User } from "../../../types/user/user.type";
import { Table } from "../Table";
import { useNavigate } from "react-router-dom";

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
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-4">
      <Table
        columns={["Id", "Login", "Rating", "Role", "Last Visit", "Created At"]}
        isAdmin={isAdmin}
      >
        {users.map((user) => (
          <tr
            key={user.id}
            className="hover:bg-turquoise-500/10 transition-colors duration-200 cursor-pointer"
            onClick={() => navigate(`/users/${user.id}`)}
          >
            <td>{user.id}</td>
            <td>{user.login}</td>
            <td>{user.rating}</td>
            <td>{user.role}</td>
            <td>
              {new Date(user.last_visit_date).toLocaleTimeString()}
              {new Date(user.last_visit_date).toLocaleDateString()}
            </td>
            <td>{new Date(user.last_visit_date).toLocaleDateString()}</td>
          </tr>
        ))}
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

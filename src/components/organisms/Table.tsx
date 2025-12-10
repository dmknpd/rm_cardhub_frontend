import type { ChildrenProps } from "../../types/ChildrenProps.types";

interface TableProps extends ChildrenProps {
  columns: string[];
  isAdmin?: boolean;
  withActions?: boolean;
}

export const Table = ({
  columns,
  children,
  withActions,
  isAdmin,
}: TableProps) => {
  return (
    <div className="overflow-x-auto">
      <table className="table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col}>{col}</th>
            ))}
            {withActions && isAdmin && (
              <>
                <th>Edit</th>
                <th>Delete</th>
              </>
            )}
          </tr>
        </thead>

        <tbody>{children}</tbody>
      </table>
    </div>
  );
};

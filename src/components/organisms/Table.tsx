import type { ChildrenProps } from "../../types/ChildrenProps.types";

interface TableProps extends ChildrenProps {
  columns: string[];
  isAdmin: boolean;
}

export const Table = ({ columns, children, isAdmin }: TableProps) => {
  return (
    <div className="overflow-x-auto">
      <table className="table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col}>{col}</th>
            ))}
            {isAdmin && (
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

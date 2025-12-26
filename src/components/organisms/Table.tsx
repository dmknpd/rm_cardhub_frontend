import { useI18n } from "../../hooks/i18n/useI18n";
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
  const { t } = useI18n();

  return (
    <div className="overflow-x-auto">
      <table className="table">
        <thead className="light:text-black">
          <tr className="light:border-black/30">
            {columns.map((col) => (
              <th key={col}>{col}</th>
            ))}
            {withActions && isAdmin && (
              <>
                <th>{t("common.edit")}</th>
                <th>{t("common.delete")}</th>
              </>
            )}
          </tr>
        </thead>

        <tbody>{children}</tbody>
      </table>
    </div>
  );
};

import { useI18n } from "../../../../hooks/i18n/useI18n";
import type { Location } from "../../../../types/card/card.type";
import type { BaseTable } from "../../../../types/Table.type";
import { Pagination } from "../../../molecules/Pagination";

import { Table } from "../../Table";
import { DeleteLocationModal } from "./DeleteLocationModal";
import { EditLocationModal } from "./EditLocationModal";

interface LocationTable extends BaseTable {
  locations: Location[];
}

export const LocationTable = ({
  locations,
  isAdmin,
  currentPage,
  totalPages,
  onPageChange,
}: LocationTable) => {
  const { t } = useI18n();

  const isEmpty = locations.length === 0;

  return (
    <div className="flex flex-col gap-4">
      <Table
        columns={[
          t("locations.form.name"),
          t("locations.form.type"),
          t("locations.form.dimension"),
        ]}
        isAdmin={isAdmin}
        withActions
      >
        {isEmpty ? (
          <tr>
            <td
              colSpan={isAdmin ? 5 : 3}
              className="text-center text-gray-400 py-8"
            >
              {t("errors.nothingFound")}
            </td>
          </tr>
        ) : (
          locations.map((location) => (
            <tr
              key={location.id}
              className="hover:bg-turquoise-500/10 transition-colors duration-200 light:hover:bg-turquoise-500/30 light:border-black/30"
            >
              <td>{location.name}</td>
              <td>{location.type}</td>
              <td>{location.dimension}</td>

              {isAdmin && (
                <>
                  <td>
                    <EditLocationModal location={location} />
                  </td>
                  <td>
                    <DeleteLocationModal location={location} />
                  </td>
                </>
              )}
            </tr>
          ))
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

import { useI18n } from "../../../../hooks/i18n/useI18n";
import type { Episode } from "../../../../types/card/card.type";
import type { BaseTable } from "../../../../types/Table.type";
import { Pagination } from "../../../molecules/Pagination";

import { Table } from "../../Table";
import { DeleteEpisodeModal } from "./DeleteEpisodeModal";
import { EditEpisodeModal } from "./EditEpisodeModal";

interface EpisodeTable extends BaseTable {
  episodes: Episode[];
}

export const EpisodeTable = ({
  episodes,
  isAdmin,
  currentPage,
  totalPages,
  onPageChange,
}: EpisodeTable) => {
  const { t } = useI18n();

  const isEmpty = episodes.length === 0;

  return (
    <div className="flex flex-col gap-4">
      <Table
        columns={[
          t("episodes.form.name"),
          t("episodes.form.episode"),
          t("episodes.form.airDate"),
        ]}
        isAdmin={isAdmin}
        withActions
      >
        {isEmpty ? (
          <tr>
            <td
              colSpan={isAdmin ? 6 : 4}
              className="text-center text-gray-400 py-8"
            >
              {t("errors.nothingFound")}
            </td>
          </tr>
        ) : (
          episodes.map((episode) => (
            <tr
              key={episode.id}
              className="hover:bg-turquoise-500/10 light:hover:bg-turquoise-500/30 light:border-black/30 transition-colors duration-200"
            >
              <td>{episode.name}</td>
              <td>{episode.episode}</td>
              <td>{new Date(episode.air_date).toLocaleDateString()}</td>

              {isAdmin && (
                <>
                  <td>
                    <EditEpisodeModal episode={episode} />
                  </td>
                  <td>
                    <DeleteEpisodeModal episode={episode} />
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

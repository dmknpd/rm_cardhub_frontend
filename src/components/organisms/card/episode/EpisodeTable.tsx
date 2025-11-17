import type { Episode } from "../../../../types/card/card.type";
import { Pagination } from "../../../molecules/Pagination";

import { Table } from "../../Table";
import { DeleteEpisodeModal } from "./DeleteEpisodeModal";
import { EditEpisodeModal } from "./EditEpisodeModal";

interface EpisodeTable {
  episodes: Episode[];
  isAdmin: boolean;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const EpisodeTable = ({
  episodes,
  isAdmin,
  currentPage,
  totalPages,
  onPageChange,
}: EpisodeTable) => {
  return (
    <div className="flex flex-col gap-4">
      <Table columns={["Id", "Name", "Episode", "Air Date"]} isAdmin={isAdmin}>
        {episodes.map((episode) => (
          <tr
            key={episode.id}
            className="hover:bg-turquoise-500/10 transition-colors duration-200"
          >
            <td>{episode.id}</td>
            <td>{episode.name}</td>
            <td>{episode.episode}</td>
            <td>{new Date(episode.air_date).toLocaleDateString()}</td>

            <td>
              <EditEpisodeModal episode={episode} />
            </td>
            <td>
              <DeleteEpisodeModal episode={episode} />
            </td>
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

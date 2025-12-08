import { TrashIcon } from "@heroicons/react/24/outline";

import { ActionModal } from "../../ActionModal";
import type { Episode } from "../../../../types/card/card.type";
import { DeleteEpisodeAction } from "../../../molecules/card/episode/DeleteEpisodeAction";

interface DeleteEpisodeModalProps {
  episode: Episode;
}

export const DeleteEpisodeModal = ({ episode }: DeleteEpisodeModalProps) => (
  <ActionModal
    title={<TrashIcon className="h-5 w-5" />}
    ActionComponent={DeleteEpisodeAction}
    actionProps={{ episode }}
  />
);

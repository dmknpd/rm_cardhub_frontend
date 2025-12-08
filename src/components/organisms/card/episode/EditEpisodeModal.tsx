import { PencilIcon } from "@heroicons/react/24/outline";
import type { Episode } from "../../../../types/card/card.type";
import { EditEpisodeForm } from "../../../molecules/card/episode/EditEpisodeForm";
import { ActionModal } from "../../ActionModal";

interface EditEpisodeModalProps {
  episode: Episode;
}

export const EditEpisodeModal = ({ episode }: EditEpisodeModalProps) => {
  return (
    <ActionModal
      title={<PencilIcon className="h-5 w-5" />}
      ActionComponent={EditEpisodeForm}
      actionProps={{ episode }}
    />
  );
};

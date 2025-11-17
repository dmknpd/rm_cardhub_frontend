import { useState } from "react";
import toast from "react-hot-toast";

import { FormContainer } from "../../FormContainer";
import { ErrorMessage } from "../../../atoms/ErrorMessage";
import { Button } from "../../../atoms/Button";
import type { Episode } from "../../../../types/card/card.type";
import { useDeleteEpisodeMutation } from "../../../../services/api/card/episode/episode.api";
import type { CloseModalProp } from "../../Modal";

interface DeleteEpisodeActionProps extends CloseModalProp {
  episode: Episode;
}

export const DeleteEpisodeAction = ({
  episode,
  closeModal,
}: DeleteEpisodeActionProps) => {
  const [error, setError] = useState<string | null>(null);
  const [deleteEpisode, { isLoading }] = useDeleteEpisodeMutation();

  const handleDelete = async () => {
    try {
      await deleteEpisode(episode.id).unwrap();

      closeModal();
      toast.success(`Episode "${episode.name}" deleted successfully!`);
    } catch (error) {
      if (typeof error === "object" && error && "data" in error) {
        const err = error as { data?: { message?: string } };
        setError(err.data?.message ?? "Unknown error");
      } else {
        setError("Unexpected error");
      }
    }
  };

  return (
    <FormContainer
      title={`Delete "${episode.name}" Episode?`}
      isLoading={isLoading}
    >
      <div className="mb-6">{error && <ErrorMessage message={error} />}</div>

      <div className="flex justify-between gap-10">
        <div className="w-full">
          <Button variant="neutral" onClick={closeModal}>
            Cancel
          </Button>
        </div>
        <div className="w-full">
          <Button variant="danger" onClick={handleDelete}>
            Delete
          </Button>
        </div>
      </div>
    </FormContainer>
  );
};

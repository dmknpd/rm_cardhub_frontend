import { useState } from "react";
import toast from "react-hot-toast";

import { FormContainer } from "../../FormContainer";
import { ErrorMessage } from "../../../atoms/ErrorMessage";
import { Button } from "../../../atoms/Button";
import type { Episode } from "../../../../types/card/card.type";
import { useDeleteEpisodeMutation } from "../../../../services/api/card/episode/episode.api";
import type { CloseModalProp } from "../../Modal";
import { useI18n } from "../../../../hooks/i18n/useI18n";

interface DeleteEpisodeActionProps extends CloseModalProp {
  episode: Episode;
}

export const DeleteEpisodeAction = ({
  episode,
  closeModal,
}: DeleteEpisodeActionProps) => {
  const { t } = useI18n();

  const [error, setError] = useState<string | null>(null);
  const [deleteEpisode, { isLoading }] = useDeleteEpisodeMutation();

  const handleDelete = async () => {
    try {
      await deleteEpisode(episode.id).unwrap();

      closeModal();
      toast.success(t("episodes.deletedSuccessfully", { name: episode.name }));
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
      title={t("episodes.delete", { name: episode.name })}
      isLoading={isLoading}
    >
      <div className="mb-6">{error && <ErrorMessage message={error} />}</div>

      <div className="flex justify-between gap-10">
        <div className="w-full">
          <Button variant="neutral" onClick={closeModal}>
            {t("common.cancel")}
          </Button>
        </div>
        <div className="w-full">
          <Button variant="danger" onClick={handleDelete}>
            {t("common.delete")}
          </Button>
        </div>
      </div>
    </FormContainer>
  );
};

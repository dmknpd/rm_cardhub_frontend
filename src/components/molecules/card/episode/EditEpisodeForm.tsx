import { useForm } from "react-hook-form";
import { useUpdateEpisodeMutation } from "../../../../services/api/card/episode/episode.api";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { handleApiFormError } from "../../../../utils/handleApiFormError";
import { EpisodeForm } from "./EpisodeForm";
import type { Episode } from "../../../../types/card/card.type";
import {
  episodeSchema,
  type EpisodeFormData,
} from "../../../../services/validation/card/episode/episode.schema";
import { isNothingChanged } from "../../../../utils/isNothingChanged";
import type { CloseModalProp } from "../../Modal";
import { useI18n } from "../../../../hooks/i18n/useI18n";

interface EditEpisodeFormProps extends CloseModalProp {
  episode: Episode;
}

export const EditEpisodeForm = ({
  episode,
  closeModal,
}: EditEpisodeFormProps) => {
  const { t } = useI18n();

  const [updateEpisode, { isLoading }] = useUpdateEpisodeMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<EpisodeFormData>({
    resolver: zodResolver(episodeSchema),
    defaultValues: {
      name: episode.name,
      episode: episode.episode,
      air_date: episode.air_date.split("T")[0],
    },
  });

  const onSubmit = async (editEpisodeData: EpisodeFormData) => {
    const nothingChanged = isNothingChanged(episode, editEpisodeData);

    if (nothingChanged) {
      closeModal();
      return;
    }

    try {
      const { data } = await updateEpisode({
        id: episode.id,
        data: editEpisodeData,
      }).unwrap();

      if (data) {
        closeModal();
        toast.success(t("episodes.updatedSuccessfully", { name: data.name }));
      }
    } catch (error) {
      handleApiFormError(error, setError);
    }
  };

  return (
    <EpisodeForm
      register={register}
      errors={errors}
      isLoading={isLoading}
      title={t("episodes.editEpisode")}
      buttonText={t("common.edit")}
      onSubmit={handleSubmit(onSubmit)}
    />
  );
};

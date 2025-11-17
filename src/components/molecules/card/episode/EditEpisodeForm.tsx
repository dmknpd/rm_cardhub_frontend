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

interface EditEpisodeFormProps extends CloseModalProp {
  episode: Episode;
}

export const EditEpisodeForm = ({
  episode,
  closeModal,
}: EditEpisodeFormProps) => {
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
        toast.success(`Episode "${data.name}" updated successfully!`);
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
      title="Edit Episode"
      buttonText="Edit"
      onSubmit={handleSubmit(onSubmit)}
    />
  );
};

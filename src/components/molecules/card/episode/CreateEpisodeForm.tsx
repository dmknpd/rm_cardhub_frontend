import { useForm } from "react-hook-form";
import { useCreateEpisodeMutation } from "../../../../services/api/card/episode/episode.api";
import {
  episodeSchema,
  type EpisodeFormData,
} from "../../../../services/validation/card/episode/episode.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { handleApiFormError } from "../../../../utils/handleApiFormError";
import { EpisodeForm } from "./EpisodeForm";
import type { CloseModalProp } from "../../Modal";
import { useI18n } from "../../../../hooks/i18n/useI18n";

export const CreateEpisodeForm = ({ closeModal }: CloseModalProp) => {
  const { t } = useI18n();

  const [createEpisode, { isLoading }] = useCreateEpisodeMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<EpisodeFormData>({
    resolver: zodResolver(episodeSchema),
  });

  const onSubmit = async (createEpisodeData: EpisodeFormData) => {
    try {
      const { data } = await createEpisode(createEpisodeData).unwrap();

      if (data) {
        closeModal();
        toast.success(t("episodes.createdSuccessfully", { name: data.name }));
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
      title={t("episodes.createEpisode")}
      buttonText={t("common.create")}
      onSubmit={handleSubmit(onSubmit)}
    />
  );
};

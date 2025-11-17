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

interface CreateEpisodeFormProps {
  closeModal: () => void;
}

export const CreateEpisodeForm = ({ closeModal }: CreateEpisodeFormProps) => {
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
        toast.success(`Episode "${data.name}" created successfully!`);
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
      title="Create New Episode"
      buttonText="Create"
      onSubmit={handleSubmit(onSubmit)}
    />
  );
};

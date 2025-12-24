import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { handleApiFormError } from "../../../utils/handleApiFormError";
import { Button } from "../../atoms/Button";
import { FormContainer } from "../FormContainer";
import { ErrorMessage } from "../../atoms/ErrorMessage";
import toast from "react-hot-toast";
import type { CloseModalProp } from "../Modal";
import { useSetCardEpisodesMutation } from "../../../services/api/card/card.api";

import type { Episode } from "../../../types/card/card.type";
import { isNothingChanged } from "../../../utils/isNothingChanged";
import {
  setCardEpisodesSchema,
  type SetCardEpisodesFormData,
} from "../../../services/validation/card/set-card-episodes.schema";
import { EpisodesChipsAutocomplete } from "./episode/EpisodeChipsField";
import { useI18n } from "../../../hooks/i18n/useI18n";

interface SetCardEpisodesFormProps extends CloseModalProp {
  cardId: number;
  episodes?: Episode[];
}

export const SetCardEpisodesForm = ({
  cardId,
  episodes,
  closeModal,
}: SetCardEpisodesFormProps) => {
  const { t } = useI18n();

  const [setCardEpisode, { isLoading }] = useSetCardEpisodesMutation();

  const initialEpisodesIds = episodes?.map((episode) => episode.id);

  const {
    control,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<SetCardEpisodesFormData>({
    resolver: zodResolver(setCardEpisodesSchema),
    defaultValues: { episodesIds: initialEpisodesIds },
  });

  const onSubmit = async (cardEpisodesData: SetCardEpisodesFormData) => {
    const nothingChanged = isNothingChanged(
      { episodesIds: initialEpisodesIds },
      cardEpisodesData
    );

    if (nothingChanged) {
      closeModal();
      return;
    }

    try {
      await setCardEpisode({
        id: cardId,
        data: cardEpisodesData,
      }).unwrap();
      closeModal();
      toast.success(t("card.episodesUpdatedSuccessfully"));
    } catch (error) {
      handleApiFormError<SetCardEpisodesFormData>(error, setError);
    }
  };

  return (
    <FormContainer title={t("episodes.SetEpisodes")} isLoading={isLoading}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {errors.root && <ErrorMessage message={errors.root.message} />}

        <EpisodesChipsAutocomplete
          control={control}
          name="episodesIds"
          initialEpisodes={episodes}
        />

        <div>
          <Button disabled={isLoading}>{t("common.set")}</Button>
        </div>
      </form>
    </FormContainer>
  );
};

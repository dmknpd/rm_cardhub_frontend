import type { FieldErrors, UseFormRegister } from "react-hook-form";
import { FormContainer } from "../../FormContainer";
import { FormField } from "../../FormField";
import { ErrorMessage } from "../../../atoms/ErrorMessage";
import { Button } from "../../../atoms/Button";
import type { FormEventHandler } from "react";
import type { EpisodeFormData } from "../../../../services/validation/card/episode/episode.schema";
import { useI18n } from "../../../../hooks/i18n/useI18n";

interface EpisodeFormProps {
  register: UseFormRegister<EpisodeFormData>;
  errors: FieldErrors<EpisodeFormData>;
  isLoading: boolean;
  title: string;
  buttonText: string;
  onSubmit: FormEventHandler<HTMLFormElement>;
}

export const EpisodeForm = ({
  register,
  errors,
  isLoading,
  title,
  buttonText,
  onSubmit,
}: EpisodeFormProps) => {
  const { t } = useI18n();

  return (
    <FormContainer title={title} isLoading={isLoading}>
      <form onSubmit={onSubmit} className="space-y-8">
        <FormField
          label={t("episodes.form.name")}
          type="text"
          error={errors.name}
          {...register("name")}
        />
        <FormField
          label={t("episodes.form.episode")}
          type="text"
          error={errors.episode}
          {...register("episode")}
        />

        <FormField
          label={t("episodes.form.airDate")}
          type="date"
          error={errors.air_date}
          {...register("air_date")}
        />

        {errors.root && <ErrorMessage message={errors.root.message} />}

        <Button disabled={isLoading}>{buttonText}</Button>
      </form>
    </FormContainer>
  );
};

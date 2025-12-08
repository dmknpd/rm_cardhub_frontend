import type { FieldErrors, UseFormRegister } from "react-hook-form";
import { FormContainer } from "../../FormContainer";
import { FormField } from "../../FormField";
import { ErrorMessage } from "../../../atoms/ErrorMessage";
import { Button } from "../../../atoms/Button";
import type { FormEventHandler } from "react";
import type { EpisodeFormData } from "../../../../services/validation/card/episode/episode.schema";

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
  return (
    <FormContainer title={title} isLoading={isLoading}>
      <form onSubmit={onSubmit} className="space-y-8">
        <FormField
          label="Name"
          type="text"
          error={errors.name}
          {...register("name")}
        />
        <FormField
          label="Episode"
          type="text"
          error={errors.episode}
          {...register("episode")}
        />

        <FormField
          label="Air Date"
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

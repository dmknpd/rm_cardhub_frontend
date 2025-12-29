import type { FieldErrors, UseFormRegister } from "react-hook-form";
import { FormContainer } from "../../FormContainer";
import { FormField } from "../../FormField";
import { ErrorMessage } from "../../../atoms/ErrorMessage";
import { Button } from "../../../atoms/Button";
import type { FormEventHandler } from "react";
import type { LocationFormData } from "../../../../services/validation/card/location/location.schema";
import { useI18n } from "../../../../hooks/i18n/useI18n";

interface LocationFormProps {
  register: UseFormRegister<LocationFormData>;
  errors: FieldErrors<LocationFormData>;
  isLoading: boolean;
  title: string;
  buttonText: string;
  onSubmit: FormEventHandler<HTMLFormElement>;
}

export const LocationForm = ({
  register,
  errors,
  isLoading,
  title,
  buttonText,
  onSubmit,
}: LocationFormProps) => {
  const { t } = useI18n();

  return (
    <FormContainer title={title} isLoading={isLoading}>
      <form onSubmit={onSubmit} className="space-y-8">
        <FormField
          label={t("locations.form.name")}
          type="text"
          error={errors.name}
          {...register("name")}
        />

        <FormField
          label={t("locations.form.type")}
          type="text"
          error={errors.type}
          {...register("type")}
        />

        <FormField
          label={t("locations.form.dimension")}
          type="text"
          error={errors.dimension}
          {...register("dimension")}
        />

        {errors.root && <ErrorMessage message={errors.root.message} />}

        <Button disabled={isLoading}>{buttonText}</Button>
      </form>
    </FormContainer>
  );
};

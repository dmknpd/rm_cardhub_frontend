import type { Control, FieldErrors, UseFormRegister } from "react-hook-form";
import { FormContainer } from "../FormContainer";
import { FormField } from "../FormField";
import { ErrorMessage } from "../../atoms/ErrorMessage";
import { Button } from "../../atoms/Button";
import type { FormEventHandler } from "react";
import type { CardSetFormData } from "../../../services/validation/card-set/card-set.schema";
import type { Card } from "../../../types/card/card.type";
import { CardSetChipsAutocomplete } from "./CardSetChipsField";
import { useI18n } from "../../../hooks/i18n/useI18n";

interface CardSetFormProps {
  register: UseFormRegister<CardSetFormData>;
  errors: FieldErrors<CardSetFormData>;
  control: Control<CardSetFormData>;
  isLoading: boolean;
  title: string;
  buttonText: string;
  cards?: Card[];
  onSubmit: FormEventHandler<HTMLFormElement>;
}

export const CardSetForm = ({
  register,
  control,
  errors,
  isLoading,
  title,
  buttonText,
  cards,
  onSubmit,
}: CardSetFormProps) => {
  const { t } = useI18n();

  return (
    <FormContainer title={title} isLoading={isLoading}>
      <form onSubmit={onSubmit} className="space-y-8">
        <FormField
          label={t("cardSets.form.name")}
          type="text"
          error={errors.name}
          {...register("name")}
        />

        <FormField
          label={t("cardSets.form.bonusRating")}
          type="number"
          error={errors.bonus_rating}
          {...register("bonus_rating", {
            valueAsNumber: true,
          })}
        />

        <CardSetChipsAutocomplete
          control={control}
          name="cardsId"
          initialCards={cards}
        />

        {errors.root && <ErrorMessage message={errors.root.message} />}

        <Button disabled={isLoading}>{buttonText}</Button>
      </form>
    </FormContainer>
  );
};

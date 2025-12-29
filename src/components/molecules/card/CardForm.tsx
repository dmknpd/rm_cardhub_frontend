import type { FieldErrors, UseFormRegister } from "react-hook-form";
import { FormContainer } from "../FormContainer";
import { FormField } from "../FormField";
import { ErrorMessage } from "../../atoms/ErrorMessage";
import { Button } from "../../atoms/Button";
import type { FormEventHandler } from "react";
import {
  CardRarityEnum,
  CharacterTypeEnum,
} from "../../../types/card/card.type";
import { SelectField } from "../SelectField";
import type { CardFormData } from "../../../services/validation/card/card.schema";
import { useI18n } from "../../../hooks/i18n/useI18n";

interface CardFormProps {
  register: UseFormRegister<CardFormData>;
  errors: FieldErrors<CardFormData>;
  isLoading: boolean;
  title: string;
  buttonText: string;
  onSubmit: FormEventHandler<HTMLFormElement>;
}

export const CardForm = ({
  register,
  errors,
  isLoading,
  title,
  buttonText,
  onSubmit,
}: CardFormProps) => {
  const { t } = useI18n();

  const CardRarity = CardRarityEnum.map((rarity) => ({
    label: rarity,
    value: rarity,
  }));
  const CharacterType = CharacterTypeEnum.map((type) => ({
    label: type,
    value: type,
  }));

  return (
    <FormContainer title={title} isLoading={isLoading}>
      <form onSubmit={onSubmit} className="space-y-8">
        <FormField
          label={t("cards.form.name")}
          type="text"
          error={errors.name}
          {...register("name")}
        />

        <FormField
          label={t("cards.form.image")}
          type="text"
          error={errors.image}
          {...register("image")}
        />

        <SelectField
          label={t("cards.form.rarity")}
          options={CardRarity}
          {...register("rarity")}
        />

        <SelectField
          label={t("cards.form.characterType")}
          options={CharacterType}
          {...register("character_type")}
        />

        {errors.root && <ErrorMessage message={errors.root.message} />}

        <Button disabled={isLoading}>{buttonText}</Button>
      </form>
    </FormContainer>
  );
};

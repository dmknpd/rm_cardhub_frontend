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
          label="image"
          type="text"
          error={errors.image}
          {...register("image")}
        />

        <SelectField
          label="Rarity"
          options={CardRarityEnum}
          {...register("rarity")}
        />

        <SelectField
          label="Character Type"
          options={CharacterTypeEnum}
          {...register("character_type")}
        />

        {errors.root && <ErrorMessage message={errors.root.message} />}

        <Button disabled={isLoading}>{buttonText}</Button>
      </form>
    </FormContainer>
  );
};

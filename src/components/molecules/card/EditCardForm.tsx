import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { FormField } from "../FormField";
import { handleApiFormError } from "../../../utils/handleApiFormError";
import { Button } from "../../atoms/Button";
import { FormContainer } from "../FormContainer";
import { ErrorMessage } from "../../atoms/ErrorMessage";
import {
  CardRarityEnum,
  CharacterTypeEnum,
  type Card,
} from "../../../types/card/card.type";
import {
  editCardSchema,
  type EditCardFormData,
} from "../../../services/validation/card/edit-card.schema";
import { useUpdateCardMutation } from "../../../services/api/card/card.api";
import { SelectField } from "../SelectField";
import { isNothingChanged } from "../../../utils/isNothingChanged";
import toast from "react-hot-toast";

interface EditCardFormProps {
  card: Card;
  closeModal: () => void;
}

export const EditCardForm = ({ card, closeModal }: EditCardFormProps) => {
  const [updateCard, { isLoading }] = useUpdateCardMutation();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<EditCardFormData>({
    resolver: zodResolver(editCardSchema),
    defaultValues: {
      name: card.name,
      rarity: card.rarity,
      character_type: card.character_type,
      image: card.image,
    },
  });

  const onSubmit = async (editCardData: EditCardFormData) => {
    const nothingChanged = isNothingChanged(card, editCardData, [
      "name",
      "rarity",
      "character_type",
      "image",
    ]);

    if (nothingChanged) {
      closeModal();
      return;
    }

    try {
      await updateCard({
        id: card.id,
        data: editCardData,
      }).unwrap();

      closeModal();
      toast.success(`Card "${card.name}" updated successfully!`);
    } catch (error) {
      handleApiFormError<EditCardFormData>(error, setError);
    }
  };

  return (
    <FormContainer title="Edit Card" isLoading={isLoading}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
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

        <div>
          <Button disabled={isLoading}>Edit</Button>
        </div>
      </form>
    </FormContainer>
  );
};

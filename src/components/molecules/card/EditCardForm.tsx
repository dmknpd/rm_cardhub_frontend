import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { handleApiFormError } from "../../../utils/handleApiFormError";
import { isNothingChanged } from "../../../utils/isNothingChanged";
import type { CloseModalProp } from "../Modal";
import type { Card } from "../../../types/card/card.type";
import { useUpdateCardMutation } from "../../../services/api/card/card.api";
import {
  cardSchema,
  type CardFormData,
} from "../../../services/validation/card/card.schema";
import { CardForm } from "./CardForm";

interface EditCardFormProps extends CloseModalProp {
  card: Card;
}

export const EditCardForm = ({ card, closeModal }: EditCardFormProps) => {
  const [updateCard, { isLoading }] = useUpdateCardMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<CardFormData>({
    resolver: zodResolver(cardSchema),
    defaultValues: {
      name: card.name,
      rarity: card.rarity,
      character_type: card.character_type,
      image: card.image,
    },
  });

  const onSubmit = async (editCardData: CardFormData) => {
    const nothingChanged = isNothingChanged(card, editCardData);

    if (nothingChanged) {
      closeModal();
      return;
    }

    try {
      const { data } = await updateCard({
        id: card.id,
        data: editCardData,
      }).unwrap();

      if (data) {
        closeModal();
        toast.success(`Card "${data.name}" updated successfully!`);
      }
    } catch (error) {
      handleApiFormError(error, setError);
    }
  };

  return (
    <CardForm
      register={register}
      errors={errors}
      isLoading={isLoading}
      title="Edit Card"
      buttonText="Edit"
      onSubmit={handleSubmit(onSubmit)}
    />
  );
};

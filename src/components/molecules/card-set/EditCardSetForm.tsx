import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { handleApiFormError } from "../../../utils/handleApiFormError";
import {
  cardSetSchema,
  type CardSetFormData,
} from "../../../services/validation/card-set/card-set.schema";
import { useUpdateCardSetMutation } from "../../../services/api/card-set/card-set.api";
import { CardSetForm } from "./CardSetForm";
import type { CardSet } from "../../../types/card-set/card-set.type";
import type { CloseModalProp } from "../Modal";
import { isNothingChanged } from "../../../utils/isNothingChanged";

interface EditCardSetFormProps extends CloseModalProp {
  cardSet: CardSet;
}

export const EditCardSetForm = ({
  cardSet,
  closeModal,
}: EditCardSetFormProps) => {
  const [updateCardSet, { isLoading }] = useUpdateCardSetMutation();

  const initialCardsId = cardSet.cards.map((card) => card.id);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<CardSetFormData>({
    resolver: zodResolver(cardSetSchema),
    defaultValues: {
      name: cardSet.name,
      bonus_rating: cardSet.bonus_rating,
      cardsId: initialCardsId,
    },
  });

  const onSubmit = async (editCardSetData: CardSetFormData) => {
    const nothingChanged = isNothingChanged(cardSet, editCardSetData);

    if (nothingChanged) {
      closeModal();
      return;
    }

    try {
      const { data } = await updateCardSet({
        id: cardSet.id,
        data: editCardSetData,
      }).unwrap();

      if (data) {
        closeModal();
        toast.success(`Card Set "${data.name}" updated successfully!`);
      }
    } catch (error) {
      handleApiFormError(error, setError);
    }
  };

  return (
    <CardSetForm
      register={register}
      control={control}
      errors={errors}
      isLoading={isLoading}
      title="Edit Card Set"
      buttonText="Edit"
      cards={cardSet.cards}
      onSubmit={handleSubmit(onSubmit)}
    />
  );
};

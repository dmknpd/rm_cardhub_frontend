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
import { useI18n } from "../../../hooks/i18n/useI18n";

interface EditCardFormProps extends CloseModalProp {
  card: Card;
}

export const EditCardForm = ({ card, closeModal }: EditCardFormProps) => {
  const { t } = useI18n();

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
        toast.success(
          `${t("cards.single")} "${data.name}" ${t(
            "common.updatedSuccessfully"
          )}!`
        );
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
      title={t("cards.editCard")}
      buttonText={t("common.edit")}
      onSubmit={handleSubmit(onSubmit)}
    />
  );
};

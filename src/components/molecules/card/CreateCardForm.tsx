import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { handleApiFormError } from "../../../utils/handleApiFormError";
import { CardForm } from "./CardForm";
import { useCreateCardMutation } from "../../../services/api/card/card.api";
import {
  cardSchema,
  type CardFormData,
} from "../../../services/validation/card/card.schema";
import { useNavigate } from "react-router-dom";
import { useI18n } from "../../../hooks/i18n/useI18n";

export const CreateCardForm = () => {
  const [createCard, { isLoading }] = useCreateCardMutation();

  const { t } = useI18n();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<CardFormData>({
    resolver: zodResolver(cardSchema),
  });
  const navigate = useNavigate();

  const onSubmit = async (createCardData: CardFormData) => {
    try {
      const { data } = await createCard(createCardData).unwrap();

      if (data) {
        navigate(`/cards/${data.id}`);

        toast.success(
          `${t("cards.single")} "${data.name}" ${t(
            "common.createdSuccessfully"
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
      title={t("cards.createCard")}
      buttonText={t("common.create")}
      onSubmit={handleSubmit(onSubmit)}
    />
  );
};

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

export const CreateCardForm = () => {
  const [createCard, { isLoading }] = useCreateCardMutation();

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

        toast.success(`Card "${data.name}" created successfully!`);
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
      title="Create New Card"
      buttonText="Create"
      onSubmit={handleSubmit(onSubmit)}
    />
  );
};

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
} from "../../../types/card/card.type";
import { useCreateCardMutation } from "../../../services/api/card/card.api";
import { SelectField } from "../SelectField";
import {
  createCardSchema,
  type CreateCardFormData,
} from "../../../services/validation/card/create-card.schema";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export const CreateCardForm = () => {
  const navigate = useNavigate();

  const [createCard, { isLoading }] = useCreateCardMutation();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<CreateCardFormData>({
    resolver: zodResolver(createCardSchema),
  });

  const onSubmit = async (createCardData: CreateCardFormData) => {
    try {
      const { data } = await createCard(createCardData).unwrap();
      if (data) {
        navigate(`/cards/${data.id}`);
      }
      toast.success(`Card "${data?.name}" created successfully!`);
    } catch (error) {
      handleApiFormError<CreateCardFormData>(error, setError);
    }
  };

  return (
    <FormContainer title="Create New Card" isLoading={isLoading}>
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
          <Button disabled={isLoading}>Create</Button>
        </div>
      </form>
    </FormContainer>
  );
};

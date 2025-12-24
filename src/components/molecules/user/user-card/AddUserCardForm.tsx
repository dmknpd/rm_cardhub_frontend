import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { handleApiFormError } from "../../../../utils/handleApiFormError";
import type { CloseModalProp } from "../../Modal";
import { useAddUserCardMutation } from "../../../../services/api/user/user-card/user-card.api";
import {
  addUserCardSchema,
  type AddUserCardFormData,
} from "../../../../services/validation/user/user-card/add-user-card.schema";
import { FormContainer } from "../../FormContainer";
import { ErrorMessage } from "../../../atoms/ErrorMessage";
import { Button } from "../../../atoms/Button";
import { UserCardAutocomplete } from "./UserCardAutocomplete";
import { useI18n } from "../../../../hooks/i18n/useI18n";

interface AddUserCardFormProps extends CloseModalProp {
  userId: number;
}

export const AddUserCardForm = ({
  userId,
  closeModal,
}: AddUserCardFormProps) => {
  const { t } = useI18n();

  const [addUserCard, { isLoading }] = useAddUserCardMutation();

  const {
    control,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<AddUserCardFormData>({
    resolver: zodResolver(addUserCardSchema),
  });

  const onSubmit = async (addUserCardData: AddUserCardFormData) => {
    try {
      const { data } = await addUserCard({
        id: userId,
        data: addUserCardData,
      }).unwrap();

      if (data) {
        closeModal();
        toast.success(
          t("userCards.addedSuccessfully", { name: data.card.name })
        );
      }
    } catch (error) {
      handleApiFormError(error, setError);
    }
  };

  return (
    <FormContainer title={t("userCards.addCard")} isLoading={isLoading}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        <UserCardAutocomplete control={control} name="cardId" />

        {errors.root && <ErrorMessage message={errors.root.message} />}

        <div>
          <Button disabled={isLoading}>{t("common.set")}</Button>
        </div>
      </form>
    </FormContainer>
  );
};

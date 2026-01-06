import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { handleApiFormError } from "../../../utils/handleApiFormError";
import type { CloseModalProp } from "../Modal";
import { FormContainer } from "../FormContainer";
import { ErrorMessage } from "../../atoms/ErrorMessage";
import { Button } from "../../atoms/Button";
import { useCreateChatMutation } from "../../../services/api/chat/chat.api";
import {
  chatSchema,
  type ChatFormData,
} from "../../../services/validation/chat/chat.schema";
import { UserChatChipsAutocomplete } from "./UserChatChipsAutocomplete";
import { useNavigate } from "react-router-dom";
import { useI18n } from "../../../hooks/i18n/useI18n";

export const CreateChatForm = ({ closeModal }: CloseModalProp) => {
  const { t } = useI18n();

  const navigate = useNavigate();
  const [createChat, { isLoading }] = useCreateChatMutation();

  const {
    control,
    handleSubmit,
    formState: { errors },
    setError,
    reset,
  } = useForm<ChatFormData>({
    resolver: zodResolver(chatSchema),
    defaultValues: { userIds: [] },
  });

  const onSubmit = async (createChatData: ChatFormData) => {
    try {
      const { data } = await createChat(createChatData).unwrap();

      if (data) {
        reset();
        closeModal();
        toast.success(t("chats.createdSuccessfully"));
        navigate("/chats", { state: { chatId: data.id } });
      }
    } catch (error) {
      handleApiFormError(error, setError);
    }
  };

  return (
    <FormContainer title={t("chats.createChat")} isLoading={isLoading}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        <UserChatChipsAutocomplete control={control} name="userIds" />

        {errors.root && <ErrorMessage message={errors.root.message} />}

        <div>
          <Button disabled={isLoading}>{t("common.create")}</Button>
        </div>
      </form>
    </FormContainer>
  );
};

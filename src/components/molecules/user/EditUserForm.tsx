import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { FormField } from "../FormField";
import { handleApiFormError } from "../../../utils/handleApiFormError";
import { Button } from "../../atoms/Button";
import {
  editUserSchema,
  type EditUserFormData,
} from "../../../services/validation/user/edit-user.schema";
import { useUpdateUserMutation } from "../../../services/api/user/user.api";
import type { User } from "../../../types/user/user.type";
import { FormContainer } from "../FormContainer";
import { ErrorMessage } from "../../atoms/ErrorMessage";
import toast from "react-hot-toast";
import { isNothingChanged } from "../../../utils/isNothingChanged";
import type { CloseModalProp } from "../Modal";
import { useI18n } from "../../../hooks/i18n/useI18n";

interface EditUserFormProps extends CloseModalProp {
  user: User;
}

export const EditUserForm = ({ user, closeModal }: EditUserFormProps) => {
  const [updateUser, { isLoading }] = useUpdateUserMutation();

  const { t } = useI18n();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<EditUserFormData>({
    resolver: zodResolver(editUserSchema),
    defaultValues: {
      login: user.login,
      email: user.email,
    },
  });

  const onSubmit = async (editUserData: EditUserFormData) => {
    const nothingChanged = isNothingChanged(user, editUserData);

    if (nothingChanged) {
      closeModal();
      return;
    }

    try {
      await updateUser({
        id: user.id,
        data: editUserData,
      }).unwrap();

      closeModal();
      toast.success(`${t("user.profile")} ${t("common.updatedSuccessfully")}!`);
    } catch (error) {
      handleApiFormError<EditUserFormData>(error, setError);
    }
  };

  return (
    <FormContainer title={t("user.editProfile")} isLoading={isLoading}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          label={t("auth.form.login")}
          type="text"
          error={errors.login}
          {...register("login")}
        />

        <FormField
          label={t("auth.form.email")}
          type="email"
          error={errors.email}
          {...register("email")}
        />

        {errors.root && <ErrorMessage message={errors.root.message} />}

        <div>
          <Button disabled={isLoading}>{t("common.edit")}</Button>
        </div>
      </form>
    </FormContainer>
  );
};

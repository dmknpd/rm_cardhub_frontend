import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useI18n } from "../../../hooks/i18n/useI18n";
import toast from "react-hot-toast";

import { FormField } from "../FormField";
import { handleApiFormError } from "../../../utils/handleApiFormError";
import { Button } from "../../atoms/Button";
import { useUpdateUserPasswordMutation } from "../../../services/api/user/user.api";
import { FormContainer } from "../FormContainer";
import { ErrorMessage } from "../../atoms/ErrorMessage";
import type { CloseModalProp } from "../Modal";

import {
  editPasswordSchema,
  type EditPasswordFormData,
} from "../../../services/validation/user/edit-password.schema";

interface EditPasswordFormProps extends CloseModalProp {
  userId: number;
}

export const EditPasswordForm = ({
  userId,
  closeModal,
}: EditPasswordFormProps) => {
  const [updatePassword, { isLoading }] = useUpdateUserPasswordMutation();

  const { t } = useI18n();

  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors },
  } = useForm<EditPasswordFormData>({
    resolver: zodResolver(editPasswordSchema),
    defaultValues: {
      oldPassword: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (editPasswordData: EditPasswordFormData) => {
    try {
      await updatePassword({
        id: userId,
        data: editPasswordData,
      }).unwrap();

      closeModal();
      toast.success(
        `${t("auth.form.password")} ${t("common.updatedSuccessfully")}!`
      );
      reset();
    } catch (error) {
      handleApiFormError<EditPasswordFormData>(error, setError);
    }
  };

  return (
    <FormContainer title={t("user.editProfile")} isLoading={isLoading}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          label={t("auth.form.oldPassword")}
          type="password"
          error={errors.oldPassword}
          {...register("oldPassword")}
        />

        <FormField
          label={t("auth.form.newPassword")}
          type="password"
          error={errors.password}
          {...register("password")}
        />

        <FormField
          label={t("auth.form.confirmNewPassword")}
          type="password"
          error={errors.confirmPassword}
          {...register("confirmPassword")}
        />

        {errors.root && <ErrorMessage message={errors.root.message} />}

        <div>
          <Button disabled={isLoading}>{t("common.edit")}</Button>
        </div>
      </form>
    </FormContainer>
  );
};

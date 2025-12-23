import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { FormField } from "../FormField";
import {
  registerSchema,
  type RegisterFormData,
} from "../../../services/validation/auth/register.schema";
import { useRegisterUserMutation } from "../../../services/api/auth/auth.api";
import { useAppDispatch } from "../../../store/hooks";
import { setAccessToken } from "../../../store/auth/auth.slice";
import { handleApiFormError } from "../../../utils/handleApiFormError";
import { Button } from "../../atoms/Button";
import { FormContainer } from "../FormContainer";
import { ErrorMessage } from "../../atoms/ErrorMessage";
import { ExternalAuthButtons } from "./ExternalAuthButtons";
import { useI18n } from "../../../hooks/i18n/useI18n";

interface RegisterFormProps {
  closeModal: () => void;
}

export const RegisterForm = ({ closeModal }: RegisterFormProps) => {
  const dispatch = useAppDispatch();

  const [registerUser, { isLoading }] = useRegisterUserMutation();

  const { t } = useI18n();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (registerData: RegisterFormData) => {
    try {
      const { data } = await registerUser(registerData).unwrap();

      if (data) {
        dispatch(setAccessToken(data.accessToken));
        closeModal();
      }
    } catch (error) {
      handleApiFormError<RegisterFormData>(error, setError);
    }
  };

  return (
    <FormContainer title={t("auth.register")} isLoading={isLoading}>
      <div className="space-y-2">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            label={t("auth.form.login")}
            type="text"
            required
            error={errors.login}
            {...register("login")}
          />

          <FormField
            label={t("auth.form.email")}
            type="email"
            required
            error={errors.email}
            {...register("email")}
          />

          <FormField
            label={t("auth.form.password")}
            type="password"
            required
            error={errors.password}
            {...register("password")}
          />

          <FormField
            label={t("auth.form.confirmPassword")}
            type="password"
            required
            error={errors.confirmPassword}
            {...register("confirmPassword")}
          />

          {errors.root && <ErrorMessage message={errors.root.message} />}

          <div>
            <Button disabled={isLoading}>{t("auth.register")}</Button>
          </div>
        </form>

        <ExternalAuthButtons label={t("auth.signUpWith")} />
      </div>
    </FormContainer>
  );
};

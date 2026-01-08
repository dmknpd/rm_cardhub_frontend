import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { FormField } from "../FormField";
import {
  registerSchema,
  type RegisterFormData,
} from "../../../services/validation/auth/register.schema";
import { useRegisterUserMutation } from "../../../services/api/auth/auth.api";
import { handleApiFormError } from "../../../utils/handleApiFormError";
import { Button } from "../../atoms/Button";
import { FormContainer } from "../FormContainer";
import { ErrorMessage } from "../../atoms/ErrorMessage";
import { ExternalAuthButtons } from "./ExternalAuthButtons";
import { useI18n } from "../../../hooks/i18n/useI18n";
import { useState } from "react";

export const RegisterForm = () => {
  const [message, setMessage] = useState<string | null>(null);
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
      const { message } = await registerUser(registerData).unwrap();

      if (message) {
        setMessage(message);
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
          {message && <p className="text-green-500 text-center">{message}</p>}

          <div>
            <Button disabled={isLoading}>{t("auth.register")}</Button>
          </div>
        </form>

        <ExternalAuthButtons label={t("auth.signUpWith")} />
      </div>
    </FormContainer>
  );
};

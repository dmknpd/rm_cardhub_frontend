import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { FormField } from "../FormField";
import {
  loginSchema,
  type LoginFormData,
} from "../../../services/validation/auth/login.schema";
import { useAppDispatch } from "../../../store/hooks";
import { useLoginUserMutation } from "../../../services/api/auth/auth.api";
import { setAccessToken } from "../../../store/auth/auth.slice";
import { handleApiFormError } from "../../../utils/handleApiFormError";
import { Button } from "../../atoms/Button";
import { FormContainer } from "../FormContainer";
import { ErrorMessage } from "../../atoms/ErrorMessage";
import { ExternalAuthButtons } from "./ExternalAuthButtons";
import { useI18n } from "../../../hooks/i18n/useI18n";

interface LoginFormProps {
  closeModal: () => void;
}

export const LoginForm = ({ closeModal }: LoginFormProps) => {
  const dispatch = useAppDispatch();

  const [loginUser, { isLoading }] = useLoginUserMutation();

  const { t } = useI18n();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (loginData: LoginFormData) => {
    try {
      const { data } = await loginUser(loginData).unwrap();

      if (data) {
        dispatch(setAccessToken(data.accessToken));
        closeModal();
      }
    } catch (error) {
      handleApiFormError<LoginFormData>(error, setError);
    }
  };

  return (
    <FormContainer title={t("auth.login")} isLoading={isLoading}>
      <div className="space-y-2">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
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

          {errors.root && <ErrorMessage message={errors.root.message} />}

          <div>
            <Button disabled={isLoading}>{t("auth.login")}</Button>
          </div>
        </form>

        <ExternalAuthButtons label={t("auth.signInWith")} />
      </div>
    </FormContainer>
  );
};

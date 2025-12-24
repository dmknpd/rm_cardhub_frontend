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
import toast from "react-hot-toast";
import { ExternalAuthButtons } from "./ExternalAuthButtons";

interface RegisterFormProps {
  closeModal: () => void;
}

export const RegisterForm = ({ closeModal }: RegisterFormProps) => {
  const dispatch = useAppDispatch();

  const [registerUser, { isLoading }] = useRegisterUserMutation();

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
        toast.success("Account created successfully!");
      }
    } catch (error) {
      handleApiFormError<RegisterFormData>(error, setError);
    }
  };

  return (
    <FormContainer title="Registration" isLoading={isLoading}>
      <div className="space-y-2">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            label="Login"
            type="text"
            required
            error={errors.login}
            {...register("login")}
          />

          <FormField
            label="Email"
            type="email"
            required
            error={errors.email}
            {...register("email")}
          />

          <FormField
            label="Password"
            type="password"
            required
            error={errors.password}
            {...register("password")}
          />

          <FormField
            label="Confirm password"
            type="password"
            required
            error={errors.confirmPassword}
            {...register("confirmPassword")}
          />

          {errors.root && <ErrorMessage message={errors.root.message} />}

          <div>
            <Button disabled={isLoading}>Register</Button>
          </div>
        </form>

        <ExternalAuthButtons label="or sign up with" />
      </div>
    </FormContainer>
  );
};

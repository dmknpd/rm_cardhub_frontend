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
import toast from "react-hot-toast";
import { ExternalAuthButtons } from "./ExternalAuthButtons";

interface LoginFormProps {
  closeModal: () => void;
}

export const LoginForm = ({ closeModal }: LoginFormProps) => {
  const dispatch = useAppDispatch();

  const [loginUser, { isLoading }] = useLoginUserMutation();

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
        toast.success("Logged in successfully!");
      }
    } catch (error) {
      handleApiFormError<LoginFormData>(error, setError);
    }
  };

  return (
    <FormContainer title="Login" isLoading={isLoading}>
      <div className="space-y-2">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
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

          {errors.root && <ErrorMessage message={errors.root.message} />}

          <div>
            <Button disabled={isLoading}>Login</Button>
          </div>
        </form>

        <ExternalAuthButtons />
      </div>
    </FormContainer>
  );
};

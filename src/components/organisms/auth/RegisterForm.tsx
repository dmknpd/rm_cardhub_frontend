import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";

import { FormField } from "../../molecules/FormField";
import {
  registerSchema,
  type RegisterFormData,
} from "../../../services/validation/auth/register.schema";
import { useRegisterUserMutation } from "../../../services/api/auth/auth.api";
import { useAppDispatch } from "../../../store/hooks";
import { setAccessToken } from "../../../store/auth/auth.slice";
import { handleApiFormError } from "../../../utils/handleApiFormError";

export const RegisterForm = () => {
  const navigate = useNavigate();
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

        navigate("/");
      }
    } catch (error) {
      handleApiFormError<RegisterFormData>(error, setError);
    }
  };

  return (
    <div className="flex flex-col">
      <div className="sm:mx-auto sm:w-full sm:max-w-sm">
        <h2 className=" text-center text-2xl/9 font-bold tracking-tight text-white">
          Register
        </h2>
      </div>

      <div className="mt-6 sm:mx-auto sm:w-full sm:max-w-sm">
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

          {errors.root && (
            <p className="text-red-500 text-sm text-center">
              {errors.root.message}
            </p>
          )}

          <div>
            <button
              disabled={isLoading}
              className="btn btn-soft bg-turquoise-600 hover:bg-turquoise-500 w-full"
            >
              {isLoading ? <div className="button_loader"></div> : "Register"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";

import { FormField } from "../../molecules/FormField";
import {
  loginSchema,
  type LoginFormData,
} from "../../../services/validation/auth/login.schema";
import { useAppDispatch } from "../../../store/hooks";
import { useLoginUserMutation } from "../../../services/api/auth/auth.api";
import { setAccessToken } from "../../../store/auth/auth.slice";
import { handleApiFormError } from "../../../utils/handleApiFormError";

export const LoginForm = () => {
  const navigate = useNavigate();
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

        navigate("/");
      }
    } catch (error) {
      handleApiFormError<LoginFormData>(error, setError);
    }
  };

  return (
    <div className="flex flex-col">
      <div className="sm:mx-auto sm:w-full sm:max-w-sm">
        <h2 className=" text-center text-2xl/9 font-bold tracking-tight text-white">
          Login
        </h2>
      </div>

      <div className="mt-6 sm:mx-auto sm:w-full sm:max-w-sm">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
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

          {errors.root && (
            <p className="text-red-500 text-sm text-center">
              {errors.root.message}
            </p>
          )}

          <div>
            <button
              disabled={isLoading}
              className="btn btn-soft bg-turquoise-600 hover:bg-turquoise-500 disabled:bg-gray-600 w-full"
            >
              {isLoading ? <div className="button_loader"></div> : "Login"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

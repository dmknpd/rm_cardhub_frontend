import { useForm } from "react-hook-form";
import { FormField } from "../../../components/ui/FormField";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  registerSchema,
  type RegisterFormData,
} from "../validation/register.schema";

export const RegisterForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = (data: RegisterFormData) => {
    console.log(data);
    reset();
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

          <div>
            <button className="btn btn-soft bg-turquoise-600 hover:bg-turquoise-500 w-full">
              Register
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

import { useForm } from "react-hook-form";
import { FormField } from "../../../components/ui/FormField";
import { zodResolver } from "@hookform/resolvers/zod";

import { loginSchema, type LoginFormData } from "../validation/login.schema";

export const LoginForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (data: LoginFormData) => {
    console.log(data);
    reset();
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

          <div>
            <button className="btn btn-soft bg-turquoise-600 hover:bg-turquoise-500 w-full">
              Login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

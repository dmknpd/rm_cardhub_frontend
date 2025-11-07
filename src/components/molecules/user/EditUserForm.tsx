import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { FormField } from "../FormField";
import { useAppDispatch } from "../../../store/hooks";
import { handleApiFormError } from "../../../utils/handleApiFormError";
import { Button } from "../../atoms/Button";
import {
  editUserSchema,
  type EditUserFormData,
} from "../../../services/validation/user/edit-user.schema";
import { useUpdateUserMutation } from "../../../services/api/user/user.api";
import type { User } from "../../../types/user/user.type";

interface EditUserFormProps {
  user: User;
}

export const EditUserForm = ({ user }: EditUserFormProps) => {
  const dispatch = useAppDispatch();

  const [updateUser, { isLoading }] = useUpdateUserMutation();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<EditUserFormData>({
    resolver: zodResolver(editUserSchema),
    defaultValues: {
      login: user.login,
      email: user.email,
    },
  });

  const onSubmit = async (editUserData: EditUserFormData) => {
    try {
      const { data } = await updateUser({
        id: user.id,
        data: editUserData,
      }).unwrap();
    } catch (error) {
      handleApiFormError<EditUserFormData>(error, setError);
    }
  };

  return (
    <div className="sm:mx-auto sm:w-full sm:max-w-md">
      <h2 className="text-center text-2xl/9 font-bold tracking-tight text-white">
        Edit profile
      </h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          label="Login"
          type="text"
          error={errors.login}
          {...register("login")}
        />

        <FormField
          label="Email"
          type="email"
          error={errors.email}
          {...register("email")}
        />

        {errors.root && (
          <p className="text-red-500 text-sm text-center">
            {errors.root.message}
          </p>
        )}

        <div>
          <Button disabled={isLoading}>Edit</Button>
        </div>
      </form>

      {/* TODO MOVE TO FORM CONTAINER */}
      {isLoading && (
        <div className="absolute inset-0 bg-gray-900/50 flex items-center justify-center rounded-md">
          <div className="app_loader"></div>
        </div>
      )}
    </div>
  );
};

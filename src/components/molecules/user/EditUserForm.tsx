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
import { FormContainer } from "../FormContainer";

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
    <FormContainer title="Edit profile" isLoading={isLoading}>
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
    </FormContainer>
  );
};

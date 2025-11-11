import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import clsx from "clsx";

import { Button } from "../../atoms/Button";
import { useSetUserRoleMutation } from "../../../services/api/user/user.api";
import { FormContainer } from "../FormContainer";
import { ErrorMessage } from "../../atoms/ErrorMessage";
import {
  setUserRoleSchema,
  type SetUserRoleFormData,
} from "../../../services/validation/user/set-user-role.schema";
import { handleApiFormError } from "../../../utils/handleApiFormError";

interface SetUserRoleFormProps {
  userId: number;
  role: "user" | "admin";
  onSuccess: () => void;
}

export const SetUserRoleForm = ({
  userId,
  role,
  onSuccess,
}: SetUserRoleFormProps) => {
  const [setUserRole, { isLoading }] = useSetUserRoleMutation();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<SetUserRoleFormData>({
    resolver: zodResolver(setUserRoleSchema),
    defaultValues: {
      role: role,
    },
  });

  const onSubmit = async (roleData: SetUserRoleFormData) => {
    try {
      await setUserRole({
        id: userId,
        data: roleData,
      }).unwrap();

      onSuccess();
    } catch (error) {
      handleApiFormError<SetUserRoleFormData>(error, setError);
    }
  };

  return (
    <FormContainer title="Set User Rating" isLoading={isLoading}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        <div className="flex flex-col gap-2 w-ful">
          <label className="text-md font-medium">Role:</label>
          <select
            {...register("role")}
            className={clsx(
              "input w-full outline-0 border bg-gray-800 cursor-pointer",
              errors.role
                ? "border-red-500 focus:border-red-600"
                : " focus:border-turquoise-500 focus:border-2"
            )}
          >
            <option value="user">user</option>
            <option value="admin">admin</option>
          </select>
        </div>
        {errors.root && <ErrorMessage message={errors.root.message} />}

        <div>
          <Button disabled={isLoading}>Set</Button>
        </div>
      </form>
    </FormContainer>
  );
};

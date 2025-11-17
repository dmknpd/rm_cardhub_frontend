import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "../../atoms/Button";
import { useSetUserRoleMutation } from "../../../services/api/user/user.api";
import { FormContainer } from "../FormContainer";
import { ErrorMessage } from "../../atoms/ErrorMessage";
import {
  setUserRoleSchema,
  type SetUserRoleFormData,
} from "../../../services/validation/user/set-user-role.schema";
import { handleApiFormError } from "../../../utils/handleApiFormError";
import { SelectField } from "../SelectField";
import toast from "react-hot-toast";
import { isNothingChanged } from "../../../utils/isNothingChanged";
import type { UserRole } from "../../../types/user/user.type";
import type { CloseModalProp } from "../Modal";

interface SetUserRoleFormProps extends CloseModalProp {
  userId: number;
  role: UserRole;
}

export const SetUserRoleForm = ({
  userId,
  role,
  closeModal,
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
    const nothingChanged = isNothingChanged({ role }, roleData);

    if (nothingChanged) {
      closeModal();
      return;
    }

    try {
      await setUserRole({
        id: userId,
        data: roleData,
      }).unwrap();

      closeModal();
      toast.success("User role updated successfully!");
    } catch (error) {
      handleApiFormError<SetUserRoleFormData>(error, setError);
    }
  };

  return (
    <FormContainer title="Set User Role" isLoading={isLoading}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        <SelectField
          label="Role"
          options={["user", "admin"]}
          {...register("role")}
        />
        {errors.root && <ErrorMessage message={errors.root.message} />}

        <div>
          <Button disabled={isLoading}>Set</Button>
        </div>
      </form>
    </FormContainer>
  );
};

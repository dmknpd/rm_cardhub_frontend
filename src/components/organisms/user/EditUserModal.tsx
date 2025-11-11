import { PencilIcon } from "@heroicons/react/24/outline";

import type { User } from "../../../types/user/user.type";
import { EditUserForm } from "../../molecules/user/EditUserForm";
import { EditEntityModal } from "../EditEntityModal";

interface EditUserModalProps {
  user: User;
}

export const EditUserModal = ({ user }: EditUserModalProps) => (
  <EditEntityModal
    title={<PencilIcon className="h-5 w-5" />}
    FormComponent={EditUserForm}
    formProps={{ user }}
  />
);

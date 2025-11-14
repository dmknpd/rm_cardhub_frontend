import { PencilIcon } from "@heroicons/react/24/outline";

import type { User } from "../../../types/user/user.type";
import { EditUserForm } from "../../molecules/user/EditUserForm";
import { ActionModal } from "../ActionModal";

interface EditUserModalProps {
  user: User;
}

export const EditUserModal = ({ user }: EditUserModalProps) => (
  <ActionModal
    title={<PencilIcon className="h-5 w-5" />}
    ActionComponent={EditUserForm}
    actionProps={{ user }}
  />
);

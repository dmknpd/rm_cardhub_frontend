import { Cog6ToothIcon } from "@heroicons/react/24/outline";

import { EditEntityModal } from "../EditEntityModal";
import { SetUserRoleForm } from "../../molecules/user/SetUserRoleForm";

interface SetUserRoleModalProps {
  userId: number;
  role: "user" | "admin";
}

export const SetUserRoleModal = ({ userId, role }: SetUserRoleModalProps) => (
  <EditEntityModal
    title={<Cog6ToothIcon className="h-4" />}
    FormComponent={SetUserRoleForm}
    formProps={{ userId, role }}
  />
);

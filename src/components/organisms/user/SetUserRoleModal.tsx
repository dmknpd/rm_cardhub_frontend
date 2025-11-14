import { Cog6ToothIcon } from "@heroicons/react/24/outline";

import { ActionModal } from "../ActionModal";
import { SetUserRoleForm } from "../../molecules/user/SetUserRoleForm";

interface SetUserRoleModalProps {
  userId: number;
  role: "user" | "admin";
}

export const SetUserRoleModal = ({ userId, role }: SetUserRoleModalProps) => (
  <ActionModal
    title={<Cog6ToothIcon className="h-4" />}
    ActionComponent={SetUserRoleForm}
    actionProps={{ userId, role }}
  />
);

import { Cog6ToothIcon } from "@heroicons/react/24/outline";
import { ActionModal } from "../ActionModal";
import { EditPasswordForm } from "../../molecules/user/EditPasswordForm";

interface EditPasswordModalProps {
  userId: number;
}

export const EditPasswordModal = ({ userId }: EditPasswordModalProps) => (
  <ActionModal
    title={<Cog6ToothIcon className="h-5 w-5" />}
    ActionComponent={EditPasswordForm}
    actionProps={{ userId }}
  />
);

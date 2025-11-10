import { PencilIcon } from "@heroicons/react/24/outline";
import { useRef } from "react";

import type { User } from "../../../types/user/user.type";
import { Modal, type ModalRef } from "../../molecules/Modal";
import { EditUserForm } from "../../molecules/user/EditUserForm";

interface EditUserModalProps {
  user: User;
}

export const EditUserModal = ({ user }: EditUserModalProps) => {
  const modalControlRef = useRef<ModalRef>(null);

  const handleSuccess = () => {
    modalControlRef.current?.closeModal();
  };

  return (
    <Modal ref={modalControlRef} title={<PencilIcon className="h-5 w-5" />}>
      <EditUserForm user={user} onSuccess={handleSuccess} />
    </Modal>
  );
};

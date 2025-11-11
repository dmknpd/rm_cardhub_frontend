import { useRef } from "react";

import { Modal, type ModalRef } from "../molecules/Modal";

interface EditEntityModalProps<T> {
  title: string | React.ReactNode;
  FormComponent: React.ComponentType<T & { onSuccess: () => void }>;
  formProps: T;
}

export const EditEntityModal = <T,>({
  title,
  FormComponent,
  formProps,
}: EditEntityModalProps<T>) => {
  const modalControlRef = useRef<ModalRef>(null);

  const handleSuccess = () => {
    modalControlRef.current?.closeModal();
  };

  return (
    <Modal ref={modalControlRef} title={title}>
      <FormComponent {...formProps} onSuccess={handleSuccess} />
    </Modal>
  );
};

import { useRef } from "react";

import { Modal, type ModalRef } from "../molecules/Modal";

interface ActionModalProps<T> {
  title: string | React.ReactNode;
  ActionComponent: React.ComponentType<Partial<T> & { closeModal: () => void }>;
  actionProps?: Partial<T>;
  variant?: "accent" | "header" | "danger" | "neutral";
  className?: string;
}

export const ActionModal = <T,>({
  title,
  ActionComponent,
  actionProps,
  variant,
  className,
}: ActionModalProps<T>) => {
  const modalControlRef = useRef<ModalRef>(null);

  const closeModal = () => {
    modalControlRef.current?.closeModal();
  };

  return (
    <Modal
      ref={modalControlRef}
      title={title}
      variant={variant}
      className={className}
    >
      <ActionComponent {...(actionProps as T)} closeModal={closeModal} />
    </Modal>
  );
};

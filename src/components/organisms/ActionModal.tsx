import { useRef } from "react";

import { Modal, type ModalRef } from "../molecules/Modal";
import type { ButtonVariant } from "../atoms/Button";

export interface ActionModalProps<T> extends ButtonVariant {
  title: string | React.ReactNode;
  ActionComponent: React.ComponentType<T & { closeModal: () => void }>;
  actionProps?: Partial<T>;
  className?: string;
  disabled?: boolean;
}

export const ActionModal = <T,>({
  title,
  ActionComponent,
  actionProps,
  variant,
  className,
  disabled,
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
      disabled={disabled}
    >
      <ActionComponent {...(actionProps as T)} closeModal={closeModal} />
    </Modal>
  );
};

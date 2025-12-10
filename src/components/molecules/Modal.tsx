import { forwardRef, useImperativeHandle, useRef, type ReactNode } from "react";
import type { ChildrenProps } from "../../types/ChildrenProps.types";
import { Button, type ButtonVariant } from "../atoms/Button";

interface ModalProps extends ChildrenProps, ButtonVariant {
  title?: string | ReactNode;
  className?: string;
}

export interface ModalRef extends CloseModalProp {
  openModal: () => void;
}

export interface CloseModalProp {
  closeModal: () => void;
}

export const Modal = forwardRef<ModalRef, ModalProps>(
  ({ title = "open", variant = "header", className, children }, ref) => {
    const dialogRef = useRef<HTMLDialogElement>(null);

    const openModal = () => dialogRef.current?.showModal();
    const closeModal = () => dialogRef.current?.close();

    useImperativeHandle(ref, () => ({
      openModal,
      closeModal,
    }));

    return (
      <>
        <div className="w-full">
          <Button onClick={openModal} variant={variant} className={className}>
            {title}
          </Button>
        </div>
        <dialog ref={dialogRef} id="modal" className="modal">
          <div className="modal-box p-8 bg-gray-900">{children}</div>
          <form method="dialog" className="modal-backdrop">
            <button onClick={closeModal}>close</button>
          </form>
        </dialog>
      </>
    );
  }
);

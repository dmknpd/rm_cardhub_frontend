import { useRef } from "react";
import type { ChildrenProps } from "../../types/ChildrenProps.types";

interface ModalProps extends ChildrenProps {
  buttonLabel?: string;
}

export const Modal = ({ buttonLabel = "open", children }: ModalProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const openModal = () => dialogRef.current?.showModal();
  const closeModal = () => dialogRef.current?.close();

  return (
    <>
      <button
        className="btn btn-outline border-0 text-lg hover:bg-white/10"
        onClick={openModal}
      >
        {buttonLabel}
      </button>
      <dialog ref={dialogRef} id="modal" className="modal">
        <div className="modal-box p-14 bg-gray-900">{children}</div>
        <form method="dialog" className="modal-backdrop">
          <button onClick={closeModal}>close</button>
        </form>
      </dialog>
    </>
  );
};

import { useRef } from "react";
import type { ChildrenProps } from "../../types/ChildrenProps.types";

interface ModalProps extends ChildrenProps {
  title?: string;
}

export const Modal = ({ title = "open", children }: ModalProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const openModal = () => dialogRef.current?.showModal();
  const closeModal = () => dialogRef.current?.close();

  return (
    <>
      <button
        className="rounded-md px-3 py-2 text-md font-medium transition-colors duration-200 cursor-pointer hover:bg-white/10"
        onClick={openModal}
      >
        {title}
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

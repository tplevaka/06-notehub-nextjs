import { useEffect, type ReactNode, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import css from "./Modal.module.css";
interface ModalProps {
  children: ReactNode;
  onClose: () => void;
}
export default function Modal({ children, onClose }: ModalProps) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);
  useEffect(() => {
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [onClose]);
  function closeOnBackdrop(event: MouseEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) onClose();
  }
  return createPortal(
    <div className={css.backdrop} onClick={closeOnBackdrop}>
      <div
        className={css.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="note-form-title"
      >
        {children}
      </div>
    </div>,
    document.getElementById("modal-root")!,
  );
}

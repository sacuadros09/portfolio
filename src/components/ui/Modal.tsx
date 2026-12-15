"use client";

import { useEffect, useId, useRef } from "react";
import { CloseIcon } from "./icons";

type Props = {
  open: boolean;
  onClose: () => void;
  title: string;
  closeLabel: string;
  children: React.ReactNode;
};

/**
 * Built on the native dialog: the browser makes the page inert, closes it with
 * Escape and returns focus to whatever opened it.
 */
export function Modal({ open, onClose, title, closeLabel, children }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const element = dialog.current!;
    if (open && !element.open) element.showModal();
    else if (!open && element.open) element.close();
  }, [open]);

  return (
    <dialog
      ref={dialog}
      aria-labelledby={titleId}
      // The state follows Escape at once. `close` arrives a moment later: acting on it
      // only while closed keeps a quick reopening from being undone.
      onCancel={onClose}
      onClose={() => !dialog.current!.open && onClose()}
      // The panel fills the dialog, so a click on the dialog itself is the backdrop.
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="modal m-auto w-[min(36rem,calc(100%-2rem))] max-h-[85svh] bg-transparent p-0 text-ink"
    >
      <div className="glass glass-bar rounded-card p-6">
        <div className="mb-4 flex items-start justify-between gap-4">
          <h2 id={titleId} className="text-2xl font-bold">
            {title}
          </h2>
          <button
            type="button"
            aria-label={closeLabel}
            onClick={onClose}
            className="-mt-2 -mr-2 grid size-11 shrink-0 place-items-center rounded-full text-muted transition-colors hover:text-ink"
          >
            <CloseIcon />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}

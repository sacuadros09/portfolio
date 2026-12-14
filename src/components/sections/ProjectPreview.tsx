"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/Modal";

type Props = {
  title: string;
  labels: { open: string; close: string };
  /** Rendered on the server; this component only opens and closes it. */
  children: React.ReactNode;
};

export function ProjectPreview({ title, labels, children }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        className="inline-flex min-h-11 items-center rounded-full border border-line-strong px-5 text-sm font-medium transition-colors hover:border-accent"
      >
        {labels.open}
        <span className="sr-only">: {title}</span>
      </button>
      <Modal open={open} onClose={() => setOpen(false)} title={title} closeLabel={labels.close}>
        {children}
      </Modal>
    </>
  );
}

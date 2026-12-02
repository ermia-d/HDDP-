import { useEffect, useRef } from "react";
import { X } from "lucide-react";

interface Props {
  title: string;
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export function ItemModal({ title, open, onClose, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (open) ref.current?.showModal();
    else ref.current?.close();
  }, [open]);

  if (!open) return null;

  return (
    <dialog
      ref={ref}
      onCancel={onClose}
      className="w-full max-w-2xl rounded-xl border border-border bg-background p-0 shadow-xl backdrop:bg-foreground/20 open:flex open:flex-col"
    >
      <div className="flex items-center justify-between px-6 py-4 border-b border-border">
        <h2 className="text-sm font-bold text-foreground">{title}</h2>
        <button onClick={onClose} className="text-foreground/40 hover:text-foreground transition-colors">
          <X className="w-4 h-4" />
        </button>
      </div>
      <div className="px-6 py-6 overflow-y-auto max-h-[70vh]">
        {children}
      </div>
    </dialog>
  );
}

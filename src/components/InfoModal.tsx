import { useEffect, type ReactNode } from "react";

interface InfoModalProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
}

export function InfoModal({ open, title, onClose, children }: InfoModalProps) {
  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose, open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="animate-backdrop-in fixed inset-0 bg-canvas/80 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="animate-modal-in relative z-10 w-full max-w-md overflow-hidden rounded-xl border border-hairline bg-surface">
        <div className="flex items-center justify-between border-b border-hairline px-6 py-4">
          <h3 className="font-display text-lg font-medium tracking-tight text-ink">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-hairline px-2.5 py-1 text-xs text-secondary transition-colors duration-150 ease-editorial hover:bg-elevated hover:text-ink"
          >
            Close
          </button>
        </div>
        <div className="space-y-3 px-6 py-5 text-sm leading-relaxed text-secondary">
          {children}
        </div>
      </div>
    </div>
  );
}

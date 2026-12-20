import { useEffect, useMemo, useRef, useState } from "react";
import { PRODUCTS } from "../data/studio";

interface CommandModalProps {
  open: boolean;
  onClose: () => void;
  onCopyEmail: () => void;
  onOpenLegal: () => void;
  onOpenPrivacy: () => void;
}

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint?: string;
  action: () => void;
}

export function CommandModal({
  open,
  onClose,
  onCopyEmail,
  onOpenLegal,
  onOpenPrivacy,
}: CommandModalProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands = useMemo<CommandItem[]>(() => {
    const productItems: CommandItem[] = PRODUCTS.filter((p) => p.url).map((product) => ({
      id: `product-${product.id}`,
      group: "Products",
      label: `Open ${product.name}`,
      hint: product.domain,
      action: () => {
        window.open(product.url, "_blank", "noopener,noreferrer");
        onClose();
      },
    }));

    return [
      {
        id: "nav-work",
        group: "Navigate",
        label: "Jump to Work",
        hint: "#work",
        action: () => {
          document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        id: "nav-studio",
        group: "Navigate",
        label: "Jump to Studio",
        hint: "#studio",
        action: () => {
          document.getElementById("studio")?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        id: "nav-log",
        group: "Navigate",
        label: "Jump to Recent Log",
        hint: "#log",
        action: () => {
          document.getElementById("log")?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        id: "nav-contact",
        group: "Navigate",
        label: "Jump to Contact",
        hint: "#contact",
        action: () => {
          document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      ...productItems,
      {
        id: "action-copy-email",
        group: "Actions",
        label: "Copy hello@subpane.com",
        hint: "clipboard",
        action: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: "action-github",
        group: "Actions",
        label: "Open GitHub",
        hint: "github.com/subpanehq",
        action: () => {
          window.open("https://github.com/subpanehq", "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "action-legal",
        group: "Info",
        label: "Legal notice",
        action: () => {
          onClose();
          onOpenLegal();
        },
      },
      {
        id: "action-privacy",
        group: "Info",
        label: "Privacy policy",
        action: () => {
          onClose();
          onOpenPrivacy();
        },
      },
    ];
  }, [onClose, onCopyEmail, onOpenLegal, onOpenPrivacy]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint?.toLowerCase().includes(q) ?? false)
    );
  }, [commands, query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (event.key === "Enter" && filtered[activeIndex]) {
        event.preventDefault();
        filtered[activeIndex].action();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, filtered, onClose, open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[14vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Command menu"
    >
      <div
        className="animate-backdrop-in fixed inset-0 bg-canvas/80 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="animate-modal-in relative z-10 w-full max-w-lg overflow-hidden rounded-xl border border-hairline bg-surface">
        <div className="flex items-center border-b border-hairline px-4">
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a section or product..."
            className="w-full bg-transparent py-3.5 text-sm text-ink placeholder:text-muted focus:outline-none"
          />
          <kbd className="rounded border border-hairline bg-canvas px-1.5 py-0.5 font-mono text-[10px] text-muted">
            ESC
          </kbd>
        </div>

        <ul className="max-h-80 overflow-y-auto py-2" role="listbox">
          {filtered.length === 0 ? (
            <li className="px-4 py-8 text-center text-sm text-muted">No matching commands.</li>
          ) : (
            filtered.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <li key={item.id} role="option" aria-selected={isActive}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={item.action}
                    className={`flex w-full items-center justify-between gap-4 px-4 py-2.5 text-left text-sm transition-colors duration-150 ease-editorial ${
                      isActive ? "bg-elevated text-ink" : "text-secondary"
                    }`}
                  >
                    <span className="truncate">{item.label}</span>
                    {item.hint && (
                      <span className="shrink-0 font-mono text-[11px] text-muted">{item.hint}</span>
                    )}
                  </button>
                </li>
              );
            })
          )}
        </ul>
      </div>
    </div>
  );
}

import { SubpaneLogo } from "./SubpaneLogo";

interface NavbarProps {
  onOpenCommand: () => void;
}

export function Navbar({ onOpenCommand }: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-hairline bg-canvas/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#top"
          aria-label="Subpane home"
          className="inline-flex items-center text-ink transition-opacity duration-150 ease-editorial hover:opacity-75"
        >
          <SubpaneLogo className="h-[22px] w-auto" />
        </a>

        <nav className="flex items-center gap-5 sm:gap-8" aria-label="Primary">
          <a
            href="#work"
            className="text-sm font-medium text-secondary transition-colors duration-150 ease-editorial hover:text-ink"
          >
            Work
          </a>
          <a
            href="#studio"
            className="text-sm font-medium text-secondary transition-colors duration-150 ease-editorial hover:text-ink"
          >
            Studio
          </a>
          <a
            href="#contact"
            className="text-sm font-medium text-secondary transition-colors duration-150 ease-editorial hover:text-ink"
          >
            Contact
          </a>

          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open command menu"
            className="hidden items-center gap-1.5 rounded-md border border-hairline bg-surface px-2.5 py-1.5 font-mono text-[11px] text-secondary transition-colors duration-150 ease-editorial hover:border-muted hover:bg-elevated hover:text-ink sm:inline-flex"
          >
            <span>⌘K</span>
          </button>
        </nav>
      </div>
    </header>
  );
}

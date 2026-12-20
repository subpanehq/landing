interface FooterProps {
  onOpenLegal: () => void;
  onOpenPrivacy: () => void;
}

export function Footer({ onOpenLegal, onOpenPrivacy }: FooterProps) {
  return (
    <footer className="border-t border-hairline">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>© 2026 Subpane</p>

        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={onOpenLegal}
            className="transition-colors duration-150 ease-editorial hover:text-ink"
          >
            Legal
          </button>
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="transition-colors duration-150 ease-editorial hover:text-ink"
          >
            Privacy
          </button>
          <a
            href="https://github.com/subpanehq"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs transition-colors duration-150 ease-editorial hover:text-ink"
          >
            github.com/subpanehq
          </a>
        </div>
      </div>
    </footer>
  );
}

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <footer className="border-t border-hairline">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>© 2026 Subpane</p>

        <div className="flex items-center gap-6">
          <a
            href="/terms"
            onClick={(e) => handleLinkClick(e, "/terms")}
            className="transition-colors duration-150 ease-editorial hover:text-ink"
          >
            Terms
          </a>
          <a
            href="/privacy"
            onClick={(e) => handleLinkClick(e, "/privacy")}
            className="transition-colors duration-150 ease-editorial hover:text-ink"
          >
            Privacy
          </a>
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

import type { ReactNode } from "react";

interface LegalLayoutProps {
  title: string;
  lastUpdated: string;
  effectiveDate?: string;
  onNavigate: (path: string) => void;
  switcher: {
    label: string;
    href: string;
    direction: "prev" | "next";
  };
  children: ReactNode;
}

export function LegalLayout({
  title,
  lastUpdated,
  effectiveDate,
  onNavigate,
  switcher,
  children,
}: LegalLayoutProps) {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <article className="mx-auto max-w-[740px] px-5 py-20 sm:px-8 sm:py-28">
      <a
        href="/"
        onClick={(e) => handleLinkClick(e, "/")}
        className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors duration-150 ease-editorial hover:text-ink"
      >
        <span aria-hidden="true">←</span>
        <span>Back to subpane.com</span>
      </a>

      <header className="mt-8 border-b border-hairline pb-8">
        <h1
          className="font-display font-medium tracking-[-0.035em] text-ink"
          style={{ fontSize: "clamp(38px, 5.5vw, 56px)", lineHeight: 1.05 }}
        >
          {title}
        </h1>
        <p className="mt-4 font-mono text-xs text-muted">
          Last updated: {lastUpdated}
          {effectiveDate ? ` · Effective date: ${effectiveDate}` : ""}
        </p>
      </header>

      <div className="legal-prose mt-10">{children}</div>

      <div className="mt-16 border-t border-hairline pt-8">
        <a
          href={switcher.href}
          onClick={(e) => handleLinkClick(e, switcher.href)}
          className="inline-flex items-center gap-2 text-sm text-secondary transition-colors duration-150 ease-editorial hover:text-ink"
        >
          {switcher.direction === "prev" && <span aria-hidden="true">←</span>}
          <span>{switcher.label}</span>
          {switcher.direction === "next" && <span aria-hidden="true">→</span>}
        </a>
      </div>
    </article>
  );
}

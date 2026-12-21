import type { ReactNode } from "react";
import { SubpaneWatermark } from "../components/SubpaneWatermark";

interface StatusPageProps {
  code: string;
  title: string;
  description: ReactNode;
  primaryAction: {
    label: string;
    href?: string;
    onClick?: () => void;
  };
  secondaryAction?: {
    label: string;
    href?: string;
    onClick?: () => void;
  };
  onNavigate?: (path: string) => void;
}

export function StatusPage({
  code,
  title,
  description,
  primaryAction,
  secondaryAction,
  onNavigate,
}: StatusPageProps) {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!onNavigate || href.startsWith("mailto:") || href.startsWith("http")) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <section className="relative flex min-h-[calc(100vh-8.5rem)] items-center overflow-hidden">
      <SubpaneWatermark />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-5 py-24 sm:px-8 sm:py-32">
        <p className="font-mono text-xs text-muted">{code}</p>

        <h1
          className="mt-4 max-w-[14ch] font-display font-medium tracking-[-0.04em] text-ink"
          style={{ fontSize: "clamp(42px, 7vw, 84px)", lineHeight: 0.98 }}
        >
          {title}
        </h1>

        <div className="mt-10 flex flex-col justify-between gap-8 border-t border-hairline pt-8 md:flex-row md:items-end">
          <p className="max-w-md text-base leading-relaxed text-secondary sm:text-lg">
            {description}
          </p>

          <div className="flex flex-wrap items-center gap-5">
            {primaryAction.href ? (
              <a
                href={primaryAction.href}
                onClick={(e) => handleLinkClick(e, primaryAction.href!)}
                className="inline-flex items-center justify-center rounded-md bg-ink px-5 py-3 text-sm font-medium text-canvas transition-opacity duration-150 ease-editorial hover:opacity-85"
              >
                {primaryAction.label}
              </a>
            ) : (
              <button
                type="button"
                onClick={primaryAction.onClick}
                className="inline-flex items-center justify-center rounded-md bg-ink px-5 py-3 text-sm font-medium text-canvas transition-opacity duration-150 ease-editorial hover:opacity-85"
              >
                {primaryAction.label}
              </button>
            )}

            {secondaryAction &&
              (secondaryAction.href ? (
                <a
                  href={secondaryAction.href}
                  onClick={(e) => handleLinkClick(e, secondaryAction.href!)}
                  className="font-mono text-sm text-secondary transition-colors duration-150 ease-editorial hover:text-ink"
                >
                  {secondaryAction.label}
                </a>
              ) : (
                <button
                  type="button"
                  onClick={secondaryAction.onClick}
                  className="font-mono text-sm text-secondary transition-colors duration-150 ease-editorial hover:text-ink"
                >
                  {secondaryAction.label}
                </button>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}

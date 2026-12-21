import { Component, type ErrorInfo, type ReactNode } from "react";
import { StatusPage } from "../pages/StatusPage";
import { SubpaneLogo } from "./SubpaneLogo";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Unhandled UI error:", error, info);
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div className="relative min-h-screen bg-canvas text-ink">
        <div className="grain-overlay" aria-hidden="true" />

        <header className="sticky top-0 z-30 border-b border-hairline bg-canvas/90 backdrop-blur-md">
          <div className="mx-auto flex h-16 max-w-[1200px] items-center px-5 sm:px-8">
            <a
              href="/"
              aria-label="Subpane home"
              className="inline-flex items-center text-ink transition-opacity duration-150 ease-editorial hover:opacity-75"
            >
              <SubpaneLogo className="h-[22px] w-auto" />
            </a>
          </div>
        </header>

        <main>
          <StatusPage
            code="500"
            title="Something went wrong."
            description={
              <>
                Well, that wasn&rsquo;t supposed to happen. Something broke on our end—try
                reloading, or email{" "}
                <a
                  href="mailto:hello@subpane.com"
                  className="font-mono text-ink underline decoration-white/20 underline-offset-4 hover:decoration-white"
                >
                  hello@subpane.com
                </a>{" "}
                if it keeps acting up.
              </>
            }
            primaryAction={{
              label: "Reload page",
              onClick: () => window.location.reload(),
            }}
            secondaryAction={{
              label: "Back to home",
              href: "/",
            }}
          />
        </main>

        <footer className="border-t border-hairline">
          <div className="mx-auto flex max-w-[1200px] items-center justify-between px-5 py-8 text-sm text-muted sm:px-8">
            <p>© 2026 Subpane</p>
            <a
              href="mailto:hello@subpane.com"
              className="font-mono text-xs transition-colors duration-150 ease-editorial hover:text-ink"
            >
              hello@subpane.com
            </a>
          </div>
        </footer>
      </div>
    );
  }
}

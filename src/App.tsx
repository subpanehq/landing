import { useCallback, useEffect, useState } from "react";
import { CommandModal } from "./components/CommandModal";
import { Footer } from "./components/Footer";
import { InfoModal } from "./components/InfoModal";
import { Navbar } from "./components/Navbar";
import {
  OnbreeMarqueeLogo,
  PaypaneMarqueeLogo,
  SlashbillMarqueeLogo,
} from "./components/ProductLogos";
import { ProductRow } from "./components/ProductRow";
import { Reveal } from "./components/Reveal";
import { SubpaneWatermark } from "./components/SubpaneWatermark";
import { PRODUCTS, RECENT_LOG } from "./data/studio";

export default function App() {
  const [commandOpen, setCommandOpen] = useState(false);
  const [activeInfo, setActiveInfo] = useState<"legal" | "privacy" | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = useCallback(() => {
    navigator.clipboard?.writeText("hello@subpane.com").catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }, []);

  // Global Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div id="top" className="relative min-h-screen bg-canvas text-ink">
      {/* Subtle fixed SVG film grain overlay */}
      <div className="grain-overlay" aria-hidden="true" />

      <Navbar onOpenCommand={() => setCommandOpen(true)} />

      <main>
        {/* 1. Hero — Massive Type + Oversized Interlocking S Watermark */}
        <section className="relative overflow-hidden border-b border-hairline">
          <SubpaneWatermark />

          <div className="relative z-10 mx-auto max-w-[1200px] px-5 pb-24 pt-20 sm:px-8 sm:pb-32 sm:pt-28 lg:pt-36">
            <h1
              className="max-w-[13ch] font-display font-medium tracking-[-0.04em] text-ink"
              style={{ fontSize: "clamp(54px, 8.5vw, 112px)", lineHeight: 0.95 }}
            >
              Software built to do one thing well.
            </h1>

            <div className="mt-12 flex flex-col justify-between gap-8 border-t border-hairline pt-8 md:mt-16 md:flex-row md:items-end">
              <p className="max-w-md text-base leading-relaxed text-secondary sm:text-lg">
                Subpane is an independent studio building focused web tools—onbree, slashbill, and
                paypane. No bloat, no noise, no dark patterns.
              </p>

              <div className="flex flex-wrap items-center gap-5">
                <a
                  href="#work"
                  className="inline-flex items-center justify-center rounded-md bg-ink px-5 py-3 text-sm font-medium text-canvas transition-opacity duration-150 ease-editorial hover:opacity-85"
                >
                  See the work
                </a>
                <a
                  href="mailto:hello@subpane.com"
                  className="font-mono text-sm text-secondary transition-colors duration-150 ease-editorial hover:text-ink"
                >
                  hello@subpane.com
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Bold Marquee Strip — monotone logos until hovered, pauses on hover */}
        <div
          className="marquee-wrapper overflow-hidden border-b border-hairline bg-surface/40 py-7 sm:py-9"
          aria-label="Subpane products"
        >
          <div className="marquee-track items-center">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex shrink-0 items-center" aria-hidden={dup === 1}>
                {[0, 1, 2].map((repeat) => (
                  <div
                    key={`${dup}-${repeat}`}
                    className="flex shrink-0 items-center"
                  >
                    <span className="flex h-11 items-center px-8 sm:px-12">
                      <OnbreeMarqueeLogo />
                    </span>
                    <span className="block h-px w-8 shrink-0 bg-white/15 sm:w-10" aria-hidden="true" />
                    <span className="flex h-11 items-center px-8 sm:px-12">
                      <SlashbillMarqueeLogo />
                    </span>
                    <span className="block h-px w-8 shrink-0 bg-white/15 sm:w-10" aria-hidden="true" />
                    <span className="flex h-11 items-center px-8 sm:px-12">
                      <PaypaneMarqueeLogo />
                    </span>
                    <span className="block h-px w-8 shrink-0 bg-white/15 sm:w-10" aria-hidden="true" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* 3. Work — Interactive Editorial Rows with Cursor Spotlight */}
        <section id="work" className="border-b border-hairline">
          <div className="mx-auto max-w-[1200px] px-5 pt-20 sm:px-8 sm:pt-24">
            <Reveal>
              <div className="flex items-baseline justify-between gap-4 pb-8">
                <h2 className="font-display text-2xl font-medium tracking-[-0.03em] text-ink sm:text-3xl">
                  Work
                </h2>
                <span className="font-mono text-xs text-muted">3 products</span>
              </div>
            </Reveal>
          </div>

          <div className="border-t border-hairline">
            {PRODUCTS.map((product) => (
              <ProductRow key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* 4. Studio Statement — Dramatic Inverted Light Contrast Flip */}
        <section id="studio" className="border-b border-hairline bg-ink text-canvas">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <h2
                className="font-display font-medium tracking-[-0.04em] text-canvas"
                style={{ fontSize: "clamp(38px, 5vw, 64px)", lineHeight: 1.02 }}
              >
                Small tools beat bloated platforms.
              </h2>
            </Reveal>

            <Reveal delay={80} className="space-y-6 text-base leading-relaxed text-canvas/75 sm:text-lg lg:col-span-6 lg:pt-2">
              <p>
                Most software grows sideways. A simple job gets buried under dashboards, seat
                tiers, popups, and features nobody asked for. Subpane goes the other way.
              </p>
              <p>
                We stay independent so we can build focused products and keep them sharp. No
                venture pressure, no growth hacks, no artificial lock-in—just straightforward tools
                we maintain carefully over time.
              </p>
              <p>
                Subpane stays monochrome and quiet so each product can keep its own identity,
                color, and voice.
              </p>
            </Reveal>
          </div>
        </section>

        {/* 5. Recent Log */}
        <section id="log" className="border-b border-hairline">
          <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 sm:py-24">
            <Reveal>
              <h2 className="mb-10 font-display text-2xl font-medium tracking-[-0.03em] text-ink sm:text-3xl">
                Recent log
              </h2>
            </Reveal>

            <Reveal delay={60}>
              <ol className="divide-y divide-hairline border-y border-hairline">
                {RECENT_LOG.map((entry) => (
                  <li
                    key={`${entry.date}-${entry.note}`}
                    className="grid grid-cols-1 gap-2 py-5 transition-colors duration-150 ease-editorial hover:bg-surface sm:grid-cols-[96px_96px_1fr] sm:items-baseline sm:gap-6 sm:px-3"
                  >
                    <span className="font-mono text-xs text-muted">{entry.date}</span>
                    <span className="inline-flex items-center gap-2 text-xs font-medium text-ink">
                      {entry.accent && (
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: entry.accent }}
                          aria-hidden="true"
                        />
                      )}
                      {entry.label}
                    </span>
                    <p className="text-sm leading-relaxed text-secondary sm:text-[15px]">
                      {entry.note}
                    </p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>

        {/* 6. Contact */}
        <section id="contact">
          <div className="mx-auto max-w-[1200px] px-5 py-24 sm:px-8 sm:py-32">
            <Reveal>
              <h2
                className="max-w-[14ch] font-display font-medium tracking-[-0.04em] text-ink"
                style={{ fontSize: "clamp(40px, 5.8vw, 72px)", lineHeight: 1.0 }}
              >
                Got a question or found a bug?
              </h2>
            </Reveal>

            <Reveal delay={80}>
              <div className="mt-12 grid grid-cols-1 gap-6 border-t border-hairline pt-10 sm:grid-cols-3 sm:gap-8">
                <div>
                  <p className="mb-2 text-xs text-muted">Email</p>
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href="mailto:hello@subpane.com"
                      className="font-mono text-sm text-ink transition-opacity duration-150 ease-editorial hover:opacity-75"
                    >
                      hello@subpane.com
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="rounded border border-hairline bg-surface px-2 py-0.5 text-[11px] text-secondary transition-colors duration-150 ease-editorial hover:border-muted hover:text-ink"
                    >
                      {copied ? "Copied" : "Copy"}
                    </button>
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-xs text-muted">Security</p>
                  <a
                    href="mailto:security@subpane.com"
                    className="font-mono text-sm text-ink transition-opacity duration-150 ease-editorial hover:opacity-75"
                  >
                    security@subpane.com
                  </a>
                </div>

                <div>
                  <p className="mb-2 text-xs text-muted">Code</p>
                  <a
                    href="https://github.com/subpanehq"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-sm text-ink transition-opacity duration-150 ease-editorial hover:opacity-75"
                  >
                    <span>github.com/subpanehq</span>
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer
        onOpenLegal={() => setActiveInfo("legal")}
        onOpenPrivacy={() => setActiveInfo("privacy")}
      />

      <CommandModal
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onCopyEmail={handleCopyEmail}
        onOpenLegal={() => setActiveInfo("legal")}
        onOpenPrivacy={() => setActiveInfo("privacy")}
      />

      <InfoModal
        open={activeInfo === "legal"}
        title="Legal"
        onClose={() => setActiveInfo(null)}
      >
        <p>
          Subpane is an independent software studio operating{" "}
          <strong className="text-ink">subpane.com</strong> and its listed products. Each product
          maintains its own terms of service.
        </p>
        <p>
          Legal inquiries:{" "}
          <a
            href="mailto:legal@subpane.com"
            className="font-mono text-ink underline underline-offset-4"
          >
            legal@subpane.com
          </a>
        </p>
      </InfoModal>

      <InfoModal
        open={activeInfo === "privacy"}
        title="Privacy"
        onClose={() => setActiveInfo(null)}
      >
        <p>
          subpane.com uses no cookies, no third-party trackers, and no analytics beacons.
        </p>
        <p>
          Questions:{" "}
          <a
            href="mailto:legal@subpane.com"
            className="font-mono text-ink underline underline-offset-4"
          >
            legal@subpane.com
          </a>
        </p>
      </InfoModal>
    </div>
  );
}

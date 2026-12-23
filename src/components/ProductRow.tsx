import { useCallback, useRef, useState, type MouseEvent } from "react";
import type { Product } from "../data/studio";

interface ProductRowProps {
  product: Product;
}

export function ProductRow({ product }: ProductRowProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });
  const isLive = Boolean(product.url);

  const handleMouseMove = useCallback((event: MouseEvent<HTMLElement>) => {
    const rect = rowRef.current?.getBoundingClientRect();
    if (!rect) return;
    setSpot({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      active: true,
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setSpot((prev) => ({ ...prev, active: false }));
  }, []);

  const inner = (
    <div
      ref={rowRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden"
    >
      {/* Cursor-following product-accent radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300 ease-editorial"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(580px circle at ${spot.x}px ${spot.y}px, rgba(${product.accentRgb}, 0.11), transparent 65%)`,
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-20">
        {product.screenshot ? (
          /* Flagship live product row with framed real screenshot (onbree) */
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="flex flex-col gap-6 lg:col-span-5">
              <div className="flex flex-col gap-4">
                <div className="inline-flex w-fit items-center gap-2 text-xs font-medium text-secondary">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: product.accent }}
                    aria-hidden="true"
                  />
                  <span className="text-ink">{product.status}</span>
                </div>

                <h3 className="transition-transform duration-200 ease-editorial group-hover:translate-x-1">
                  <img
                    src={product.logo}
                    alt={product.name}
                    className={`block ${product.logoClassName}`}
                    draggable={false}
                  />
                </h3>
              </div>

              <p className="max-w-md text-lg leading-relaxed text-ink">
                {product.summary}
              </p>

              <ul className="space-y-2.5 text-sm leading-relaxed text-secondary sm:text-[15px]">
                {product.details.map((line) => (
                  <li key={line} className="flex items-start gap-3">
                    <span
                      className="mt-2 h-1 w-1 shrink-0 rounded-full opacity-80"
                      style={{ backgroundColor: product.accent }}
                      aria-hidden="true"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <span className="inline-flex items-center gap-2 font-mono text-sm text-ink transition-colors duration-150 ease-editorial">
                  <span>{product.domain}</span>
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-200 ease-editorial group-hover:translate-x-1.5"
                    style={{ color: product.accent }}
                  >
                    →
                  </span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-lg border border-hairline bg-surface">
                <img
                  src={product.screenshot}
                  alt={product.screenshotAlt ?? `${product.name} screenshot`}
                  className="block w-full object-cover transition-transform duration-300 ease-editorial group-hover:scale-[1.015]"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        ) : (
          /* Clean editorial rows with no empty placeholders (slashbill, kintpay) */
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
            <div className="flex flex-col gap-4 lg:col-span-5">
              <div className="inline-flex w-fit items-center gap-2 text-xs font-medium text-secondary">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: product.accent }}
                  aria-hidden="true"
                />
                <span className="text-muted">{product.status}</span>
              </div>

              <h3 className="transition-transform duration-200 ease-editorial group-hover:translate-x-1">
                <img
                  src={product.logo}
                  alt={product.name}
                  className={`block ${product.logoClassName}`}
                  draggable={false}
                />
              </h3>
            </div>

            <div className="flex flex-col justify-between gap-6 lg:col-span-7 lg:pt-8">
              <p className="max-w-xl text-lg leading-relaxed text-ink sm:text-xl">
                {product.summary}
              </p>

              <ul className="space-y-2.5 text-sm leading-relaxed text-secondary sm:text-[15px]">
                {product.details.map((line) => (
                  <li key={line} className="flex items-start gap-3">
                    <span
                      className="mt-2 h-1 w-1 shrink-0 rounded-full opacity-70"
                      style={{ backgroundColor: product.accent }}
                      aria-hidden="true"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <span className="inline-flex items-center gap-2 font-mono text-sm text-muted">
                  <span>Coming soon</span>
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  if (isLive) {
    return (
      <a
        href={product.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group block border-b border-hairline bg-canvas transition-colors duration-200 ease-editorial last:border-b-0 hover:bg-surface/40"
      >
        {inner}
      </a>
    );
  }

  return (
    <div className="group border-b border-hairline bg-canvas transition-colors duration-200 ease-editorial last:border-b-0 hover:bg-surface/30">
      {inner}
    </div>
  );
}

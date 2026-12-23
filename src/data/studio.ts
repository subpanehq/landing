export type ProductStatus = "Live" | "Coming soon";

export interface Product {
  id: string;
  name: string;
  status: ProductStatus;
  accent: string;
  accentRgb: string;
  logo: string;
  logoClassName: string;
  url?: string;
  domain?: string;
  screenshot?: string;
  screenshotAlt?: string;
  summary: string;
  details: string[];
}

export interface LogEntry {
  date: string;
  label: string;
  accent?: string;
  note: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "onbree",
    name: "onbree",
    status: "Live",
    accent: "#F43F5E",
    accentRgb: "244, 63, 94",
    logo: "/logo/onbree-logo-color.svg?v=2",
    logoClassName: "h-12 w-auto max-w-full sm:h-[56px]",
    url: "https://onbree.com",
    domain: "onbree.com",
    screenshot: "/screenshots/onbree.png",
    screenshotAlt: "onbree client onboarding and ephemeral secret vault interface",
    summary:
      "Zero-knowledge client onboarding and ephemeral secret vault.",
    details: [
      "Client-side encryption directly in the browser",
      "Expiring, single-use links for sensitive handoffs",
      "Zero plaintext stored on the server",
    ],
  },
  {
    id: "slashbill",
    name: "slashbill",
    status: "Coming soon",
    accent: "#10B981",
    accentRgb: "16, 185, 129",
    logo: "/logo/slashbill-logo-color.svg",
    logoClassName: "h-12 w-auto max-w-full sm:h-[58px]",
    summary:
      "Straightforward invoicing and billing workflows without accounting bloat.",
    details: [
      "Clean, print-ready invoice generation and PDF export",
      "Multi-currency support for independent teams and agencies",
      "Focused billing history without bloated ledger menus",
    ],
  },
  {
    id: "kintpay",
    name: "kintpay",
    status: "Coming soon",
    accent: "#00C896",
    accentRgb: "0, 200, 150",
    logo: "/logo/kintpay-logo-color.svg?v=2",
    logoClassName: "h-10 w-auto max-w-full sm:h-[48px]",
    summary:
      "Customizable non-custodial crypto checkout.",
    details: [
      "Direct wallet-to-wallet settlement with no custodial middleman",
      "Configurable checkout flow built to fit your product",
      "Webhook events for automated order fulfillment",
    ],
  },
];

export const RECENT_LOG: LogEntry[] = [
  {
    date: "2026.12",
    label: "Studio",
    note: "Rebuilt subpane.com with a high-contrast editorial direction.",
  },
  {
    date: "2026.11",
    label: "onbree",
    accent: "#F43F5E",
    note: "Zero-knowledge vault and ephemeral onboarding links live.",
  },
  {
    date: "2026.10",
    label: "slashbill",
    accent: "#10B981",
    note: "Invoicing and billing workflows in development — coming soon.",
  },
  {
    date: "2026.09",
    label: "kintpay",
    accent: "#00C896",
    note: "Non-custodial checkout architecture underway.",
  },
];

/**
 * Monotone-until-hover product logos loaded directly from ready .svg files
 * in /public/logo/ (no inline SVG paths).
 */

export function OnbreeMarqueeLogo() {
  return (
    <span className="marquee-logo group/logo inline-flex h-11 items-center gap-2.5 text-muted/65 transition-colors duration-200 ease-editorial hover:text-ink">
      <span className="relative block h-[30px] w-[28px] shrink-0">
        <img
          src="/logo/onbree-mark.svg"
          alt=""
          className="absolute inset-0 block h-full w-full opacity-70 transition-opacity duration-200 ease-editorial group-hover/logo:opacity-0"
          draggable={false}
        />
        <img
          src="/logo/onbree-mark-color.svg"
          alt=""
          className="absolute inset-0 block h-full w-full opacity-0 transition-opacity duration-200 ease-editorial group-hover/logo:opacity-100"
          draggable={false}
        />
      </span>
      <span className="block -translate-y-[1px] font-display text-[32px] font-medium leading-none tracking-[-0.035em] sm:text-[36px]">
        onbree
      </span>
    </span>
  );
}

export function SlashbillMarqueeLogo() {
  return (
    <span className="marquee-logo group/logo inline-flex h-11 items-center">
      <span className="relative block h-[25px] w-[56px] shrink-0 translate-y-[1px] sm:h-[28px] sm:w-[63px]">
        <img
          src="/logo/slashbill-logo.svg"
          alt="slashbill"
          className="absolute inset-0 block h-full w-full opacity-70 transition-opacity duration-200 ease-editorial group-hover/logo:opacity-0"
          draggable={false}
        />
        <img
          src="/logo/slashbill-logo-color.svg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 block h-full w-full opacity-0 transition-opacity duration-200 ease-editorial group-hover/logo:opacity-100"
          draggable={false}
        />
      </span>
    </span>
  );
}

export function KintpayMarqueeLogo() {
  return (
    <span className="marquee-logo group/logo inline-flex h-11 items-center gap-2.5 text-muted/65 transition-colors duration-200 ease-editorial hover:text-ink">
      <span className="relative block h-[22px] w-[36px] shrink-0">
        <img
          src="/logo/kintpay-mark.svg"
          alt=""
          className="absolute inset-0 block h-full w-full opacity-70 transition-opacity duration-200 ease-editorial group-hover/logo:opacity-0"
          draggable={false}
        />
        <img
          src="/logo/kintpay-mark-color.svg"
          alt=""
          className="absolute inset-0 block h-full w-full opacity-0 transition-opacity duration-200 ease-editorial group-hover/logo:opacity-100"
          draggable={false}
        />
      </span>
      <span className="block -translate-y-[1px] font-display text-[32px] font-medium leading-none tracking-[-0.035em] sm:text-[36px]">
        kintpay
      </span>
    </span>
  );
}

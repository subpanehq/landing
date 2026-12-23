/**
 * Monotone-until-hover product logos loaded directly from ready .svg lockup files
 * in /public/logo/ (all text outlined to paths, zero external font dependencies).
 */

export function OnbreeMarqueeLogo() {
  return (
    <span className="marquee-logo group/logo inline-flex h-11 items-center">
      <span className="relative block h-[31px] w-[133px] shrink-0 sm:h-[34px] sm:w-[146px]">
        <img
          src="/logo/onbree-logo.svg?v=2"
          alt="onbree"
          className="absolute inset-0 block h-full w-full opacity-70 transition-opacity duration-200 ease-editorial group-hover/logo:opacity-0"
          draggable={false}
        />
        <img
          src="/logo/onbree-logo-color.svg?v=2"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 block h-full w-full opacity-0 transition-opacity duration-200 ease-editorial group-hover/logo:opacity-100"
          draggable={false}
        />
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
    <span className="marquee-logo group/logo inline-flex h-11 items-center">
      <span className="relative block h-[29px] w-[176px] shrink-0 translate-y-[1px] sm:h-[32px] sm:w-[194px]">
        <img
          src="/logo/kintpay-logo.svg?v=2"
          alt="kintpay"
          className="absolute inset-0 block h-full w-full opacity-70 transition-opacity duration-200 ease-editorial group-hover/logo:opacity-0"
          draggable={false}
        />
        <img
          src="/logo/kintpay-logo-color.svg?v=2"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 block h-full w-full opacity-0 transition-opacity duration-200 ease-editorial group-hover/logo:opacity-100"
          draggable={false}
        />
      </span>
    </span>
  );
}

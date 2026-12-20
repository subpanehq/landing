export function SubpaneWatermark() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-24 -right-24 h-[460px] w-[460px] select-none sm:-bottom-32 sm:-right-28 sm:h-[640px] sm:w-[640px] lg:-bottom-40 lg:-right-20 lg:h-[780px] lg:w-[780px]"
      style={{
        opacity: 0.075,
        maskImage:
          "radial-gradient(circle at 60% 55%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.55) 48%, rgba(0,0,0,0) 78%)",
        WebkitMaskImage:
          "radial-gradient(circle at 60% 55%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.55) 48%, rgba(0,0,0,0) 78%)",
      }}
    >
      <img
        src="/logo/subpane-mark.svg"
        alt=""
        className="h-full w-full"
        draggable={false}
      />
    </div>
  );
}

interface SubpaneLogoProps {
  className?: string;
}

export function SubpaneLogo({ className = "h-5 w-auto" }: SubpaneLogoProps) {
  return (
    <img
      src="/logo/subpane-lockup.svg"
      alt="subpane"
      className={`block select-none ${className}`}
      draggable={false}
    />
  );
}

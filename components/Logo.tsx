interface LogoProps {
  variant?: "horizontal" | "icon";
  height?: number;
  className?: string;
}

export function Logo({
  variant = "horizontal",
  height = 36,
  className = "",
}: LogoProps) {
  if (variant === "icon") {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src="/logo/namay-icon.svg"
        alt="Namay"
        height={height}
        width={height}
        className={className}
      />
    );
  }

  const width = Math.round(height * 3.75);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/logo/namay-logo-horizontal.svg"
      alt="Namay"
      height={height}
      width={width}
      className={className}
    />
  );
}

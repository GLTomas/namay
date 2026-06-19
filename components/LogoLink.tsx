"use client";

import { Logo } from "@/components/Logo";

export function LogoLink() {
  function handleClick(event: React.MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();

    const isHome =
      window.location.pathname === "/" || window.location.pathname === "";

    if (isHome) {
      window.location.reload();
      return;
    }

    window.location.href = "/";
  }

  return (
    <a href="/" onClick={handleClick} aria-label="Namay pradžia">
      <Logo height={44} />
    </a>
  );
}

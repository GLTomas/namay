"use client";

import Link from "next/link";
import { Logo } from "@/components/Logo";

export function LogoLink() {
  function handleClick(event: React.MouseEvent<HTMLAnchorElement>) {
    const isHome =
      window.location.pathname === "/" || window.location.pathname === "";

    if (!isHome) {
      return;
    }

    event.preventDefault();
    window.location.reload();
  }

  return (
    <Link href="/" onClick={handleClick} aria-label="Hauzy pradžia">
      <Logo height={44} />
    </Link>
  );
}

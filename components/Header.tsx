import { LogoLink } from "@/components/LogoLink";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-surface/80 backdrop-blur-md">
      <div className="mx-auto flex h-[4.5rem] max-w-5xl items-center px-6">
        <LogoLink />
      </div>
    </header>
  );
}

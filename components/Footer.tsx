import { Logo } from "@/components/Logo";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface px-6 py-12">
      <div className="mx-auto max-w-5xl text-center">
        <div className="flex justify-center">
          <Logo height={52} />
        </div>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted">
          Kuriame paprastesnę ilgalaikės nuomos patirtį Lietuvoje.
        </p>
        <a
          href="mailto:hello@namay.lt"
          className="mt-4 inline-block text-sm font-medium text-primary transition-colors hover:text-primary-hover"
        >
          hello@namay.lt
        </a>
        <p className="mt-6 text-xs text-muted">
          Jūsų el. paštą naudosime tik informacijai apie Namay.
        </p>
      </div>
    </footer>
  );
}

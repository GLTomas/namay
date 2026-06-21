import { EmailSignupForm } from "@/components/EmailSignupForm";

export function HeroSection() {
  return (
    <section className="gradient-hero px-6 pb-20 pt-16 md:pb-28 md:pt-24">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="animate-fade-up text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl md:leading-tight">
          Paprastesnė ilgalaikė būsto nuoma.
        </h1>
        <p className="animate-fade-up animation-delay-100 mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted md:text-xl">
          Kuriame platformą, kuri padės nuomininkams greičiau rasti būstą, o
          nuomotojams – tinkamus nuomininkus.
        </p>

        <div className="animate-fade-up animation-delay-200 mx-auto mt-10 max-w-md rounded-2xl border border-border bg-surface p-6 shadow-md">
          <EmailSignupForm variant="hero" submitLabel="Prisijungti prie laukiančiųjų sąrašo" />
          <p className="mt-4 text-center text-xs leading-relaxed text-muted">
            Pirmieji naudotojai gaus galimybę testuoti platformą prieš oficialų
            paleidimą.
          </p>
        </div>
      </div>
    </section>
  );
}

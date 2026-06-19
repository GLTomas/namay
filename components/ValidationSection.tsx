import { EmailSignupForm } from "@/components/EmailSignupForm";

export function ValidationSection() {
  return (
    <section className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Padėkite mums sukurti geresnę nuomos patirtį
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Šiuo metu kalbamės su nuomininkais ir nuomotojais visoje Lietuvoje
            bei renkame grįžtamąjį ryšį.
          </p>
        </div>

        <div className="mt-10 rounded-2xl border border-border bg-surface p-6 shadow-md">
          <EmailSignupForm
            variant="validation"
            showFeedback
            submitLabel="Prisijungti prie laukiančiųjų sąrašo"
          />
        </div>
      </div>
    </section>
  );
}

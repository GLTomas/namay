import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { UserCircle, Sparkles, ShieldCheck } from "lucide-react";

const FEATURES = [
  {
    title: "Nuomininkų profiliai",
    description: "Padėkite nuomotojams geriau jus pažinti.",
    icon: <UserCircle className="h-5 w-5" />,
  },
  {
    title: "Išmanesnis suderinimas",
    description: "Mažiau bereikalingų žinučių ir greitesni rezultatai.",
    icon: <Sparkles className="h-5 w-5" />,
  },
  {
    title: "Daugiau pasitikėjimo",
    description: "Skaidresnis ir patogesnis nuomos procesas.",
    icon: <ShieldCheck className="h-5 w-5" />,
  },
];

export function VisionSection() {
  return (
    <section className="gradient-section px-6 py-20 md:py-28">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <Badge className="mb-4">🚧 Kuriama</Badge>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Ką kuriame
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-muted">
            Norime sukurti vietą, kur nuomininkai ir nuomotojai galėtų lengviau
            rasti vieni kitus.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {FEATURES.map((feature) => (
            <Card
              key={feature.title}
              title={feature.title}
              description={feature.description}
              icon={feature.icon}
            />
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-muted">
          Šios funkcijos dar kuriamos ir bus prieinamos paleidus platformą.
        </p>
      </div>
    </section>
  );
}

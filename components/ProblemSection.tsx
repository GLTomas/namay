import { Card } from "@/components/ui/Card";
import { Search, MessageSquareOff, Users, ShieldAlert } from "lucide-react";

const PROBLEMS = [
  {
    title: "Daug skirtingų vietų paieškai",
    description:
      "Būsto tenka ieškoti per portalus, Facebook grupes ir pažįstamus.",
    icon: <Search className="h-5 w-5" />,
  },
  {
    title: "Per mažai atsakymų",
    description:
      "Dalis užklausų lieka be atsakymo arba būstas jau būna išnuomotas.",
    icon: <MessageSquareOff className="h-5 w-5" />,
  },
  {
    title: "Per daug netinkamų kandidatų",
    description:
      "Nuomotojai dažnai sugaišta daug laiko bendraudami su netinkamais kandidatais.",
    icon: <Users className="h-5 w-5" />,
  },
  {
    title: "Per mažai pasitikėjimo",
    description:
      "Abi pusės dažnai neturi pakankamai informacijos viena apie kitą.",
    icon: <ShieldAlert className="h-5 w-5" />,
  },
];

export function ProblemSection() {
  return (
    <section className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          Nuoma šiandien vis dar per sudėtinga
        </h2>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROBLEMS.map((problem) => (
            <Card
              key={problem.title}
              title={problem.title}
              description={problem.description}
              icon={problem.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

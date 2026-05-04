import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Stellenangebote - Fliesen Scheins & Beißel",
  description: "Machen Sie bei uns Karriere - Stellenangebote bei Fliesen Scheins und Beißel.",
};

const jobs = [
  {
    title: "Fliesen-, Platten- und Mosaikleger (m/w/d)",
    intro:
      "Fliesen Scheins & Beißel ist ein etablierter Meisterbetrieb im Fliesenhandwerk mit langjähriger Erfahrung und Spezialisierung auf hochwertigen Fliesenarbeiten.",
    tasks: [
      "Verlegung von Fliesen, Naturstein und Mosaik",
      "Erstellung von Aufmaßen",
      "Verlege-Planung und Materialkalkulation",
    ],
    benefits: [
      "Nie mehr selber Fliesen schleppen",
      "Zusatzvergütung",
      "Akkord oder Stundenlohn",
      "Regionale Projekte",
      "Firmenfahrzeug",
      "30 Urlaubstage",
      "Pünktliche Bezahlung mit Vorschuss",
      "Minimale Kundenkommunikation",
      "Arbeitskleidung gestellt",
      "Starker Teamzusammenhalt",
    ],
  },
  {
    title: "Bauhelfer (m/w/d)",
    intro: "",
    tasks: [
      "Unterstützung bei Bauarbeiten",
      "Be- und Entladen von Materialien",
      "Rückbau von Fliesenbelägen",
      "Materialvorbereitung",
      "Einfache handwerkliche Tätigkeiten",
      "Aufräumarbeiten",
      "Einhaltung von Sicherheitsvorschriften",
    ],
    benefits: [
      "Abwechslungsreiche Tätigkeit",
      "Wertschätzung",
      "Einarbeitung",
      "Moderne Ausrüstung",
      "Angemessene Vergütung",
      "Überdurchschnittliche Bezahlung mit Vorschuss",
      "30 Urlaubstage",
      "Rückenschule",
      "Regelmäßige Firmenevents",
    ],
  },
];

export default function Stellenangebote() {
  return (
    <>
      <PageHero
        title="Stellenangebote"
        subtitle="Machen Sie bei uns Karriere"
      />

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-start mb-16">
          <div className="relative aspect-video rounded-xl overflow-hidden shadow-lg">
            <Image
              src="/images/unternehmen/recruiting_video.jpg"
              alt="Karriere bei Fliesen Scheins und Beißel"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-primary-dark mb-4">
              Werden Sie Teil unseres Teams
            </h2>
            <p className="text-text-light text-lg leading-relaxed">
              Fliesen Scheins & Beißel ist ein etablierter Meisterbetrieb im
              Fliesenhandwerk mit langjähriger Erfahrung und Spezialisierung auf
              hochwertigen Fliesenarbeiten.
            </p>
          </div>
        </div>

        <div className="space-y-8">
          {jobs.map((job) => (
            <div
              key={job.title}
              className="bg-white rounded-xl shadow-md p-8 border-l-4 border-accent"
            >
              <h3 className="text-2xl font-bold text-primary-dark mb-4">
                {job.title}
              </h3>
              {job.intro && (
                <p className="text-text-light text-lg leading-relaxed mb-6">
                  {job.intro}
                </p>
              )}
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-semibold text-primary mb-3">
                    Ihre Aufgaben
                  </h4>
                  <ul className="space-y-2">
                    {job.tasks.map((task) => (
                      <li
                        key={task}
                        className="flex items-start gap-2 text-text-light"
                      >
                        <svg
                          className="w-5 h-5 text-accent mt-0.5 shrink-0"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        {task}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-primary mb-3">
                    Was wir bieten
                  </h4>
                  <ul className="space-y-2">
                    {job.benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-2 text-text-light"
                      >
                        <svg
                          className="w-5 h-5 text-accent mt-0.5 shrink-0"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"
                          />
                        </svg>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="mt-6">
                <Link
                  href="/unternehmen/kontakt"
                  className="inline-block bg-accent text-white px-6 py-3 rounded-lg font-semibold hover:bg-accent-hover transition-colors"
                >
                  Jetzt bewerben
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

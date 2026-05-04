import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Concera - Fliesen Scheins & Beißel",
  description: "Was ist CONCERA? Ein Zusammenschluss ausgewählter Fliesen-Fachbetriebe.",
};

export default function Concera() {
  return (
    <>
      <PageHero title="Was ist CONCERA?" />

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <p className="text-text-light text-lg leading-relaxed mb-6">
              CONCERA ist ein Zusammenschluss ausgewählter Fliesen-Fachbetriebe
              aus Nordrhein-Westfalen, Hessen und Rheinland-Pfalz, mit hohem
              Qualitätsanspruch.
            </p>
            <h3 className="text-xl font-bold text-primary-dark mb-4">
              Welche Vorteile CONCERA für Sie hat?
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-text-light">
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
                Wir CONCERA-Fachhändler geben die preislichen Vorteile aus
                unserem gemeinsamen Einkauf direkt an Sie weiter! Deshalb können
                Sie bei uns CONCERA-Partnern beste Qualitätsfliesen zu
                Top-Preisen beziehen.
              </li>
              <li className="flex items-start gap-3 text-text-light">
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
                Unser Verband ist immer auf der Suche nach Innovationen rund um
                Fliesen und Naturstein.
              </li>
            </ul>
          </div>
          <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-lg bg-white flex items-center justify-center p-8">
            <Image
              src="/images/unternehmen/concera.jpg"
              alt="Concera Logo"
              fill
              className="object-contain p-12"
            />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-8 text-center">
          <h3 className="text-2xl font-bold text-primary-dark mb-4">
            Stellen Sie uns Ihre Fragen.
          </h3>
          <p className="text-text-light text-lg leading-relaxed max-w-3xl mx-auto mb-6">
            Schöne Worte allein reichen aber nicht - wir lassen gern auch Taten
            sprechen. Informieren Sie sich über unsere Leistungen und Services
            oder nehmen Sie Kontakt mit uns auf. Schildern Sie uns kurz Ihre
            Anforderung oder Ihr Problem, und wir bieten Ihnen unsere Lösung
            dazu.
          </p>
          <Link
            href="/unternehmen/kontakt"
            className="inline-block bg-accent text-white px-6 py-3 rounded-lg font-semibold hover:bg-accent-hover transition-colors"
          >
            Kontakt aufnehmen
          </Link>
        </div>
      </section>
    </>
  );
}

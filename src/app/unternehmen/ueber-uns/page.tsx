import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Über uns - Fliesen Scheins & Beißel",
  description:
    "Kompetenz mit Tradition seit 1926 - Fliesen Scheins und Beißel in Aachen.",
};

export default function UeberUns() {
  return (
    <>
      <PageHero
        title="Kompetenz mit Tradition."
        subtitle="Ihr verlässlicher Partner rund um das Thema Fliesen"
      />

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <div className="prose prose-lg text-text-light space-y-4">
              <p className="leading-relaxed">
                Vertrauen, Verantwortung und Vielfalt - Mit diesen drei Worten
                lässt sich unser Familienunternehmen beschreiben. Seit 1926
                bieten wir Qualitätsfliesen aus ganz Europa an und beraten und
                unterstützen unsere Kunden bei der Realisierung ihrer
                Bauvorhaben und Modernisierungen.
              </p>
              <p className="leading-relaxed">
                Dabei stehen eine persönliche Beratung und eine termingerechte
                Ausführung unserer qualitativ hochwertigen Handwerksarbeiten im
                Vordergrund unserer Firmenphilosophie.
              </p>
            </div>

            <h2 className="text-2xl font-bold text-primary-dark">
              Wir halten, was wir versprechen.
            </h2>

            <div className="prose prose-lg text-text-light space-y-4">
              <p className="leading-relaxed">
                In unserer 250 Quadratmeter großen Ausstellung stehen Ihnen
                neben unseren fachkundigen Mitarbeitern auch die Firmeninhaber
                bei der Auswahl Ihrer Wunsch-Fliese gerne persönlich zur
                Verfügung.
              </p>
              <p className="leading-relaxed">
                Vor Ort überzeugen wir uns selbst von der optimalen Verarbeitung
                der Werkstoffe und sorgen für einen reibungslosen Ablauf der
                Arbeiten.
              </p>
              <p className="leading-relaxed">
                Von der Auswahl der Baustoffe bis zur Fertigstellung des
                Projektes: Wir begleiten Sie gerne, und das zu einem fairen
                Preis.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-bold text-primary-dark mb-4">
                Unsere Öffnungszeiten
              </h3>
              <div className="space-y-2 text-text-light">
                <div className="flex justify-between">
                  <span>Montags - Freitags</span>
                  <span className="font-medium">08:00 Uhr - 17:00 Uhr</span>
                </div>
                <p className="text-sm text-text-light/70 italic">
                  *darüber hinaus nach Vereinbarung
                </p>
                <div className="flex justify-between">
                  <span>Samstags</span>
                  <span className="font-medium">09:00 Uhr - 13:00 Uhr</span>
                </div>
              </div>
            </div>

            <div className="bg-secondary/10 rounded-xl p-6">
              <h3 className="text-xl font-bold text-primary-dark mb-3">
                Stellen Sie uns Ihre Fragen.
              </h3>
              <p className="text-text-light leading-relaxed mb-4">
                Schöne Worte allein reichen aber nicht - wir lassen gern auch
                Taten sprechen. Informieren Sie sich über unsere Leistungen und
                Services oder nehmen Sie Kontakt mit uns auf. Schildern Sie uns
                kurz Ihre Anforderung oder Ihr Problem, und wir bieten Ihnen
                unsere Lösung dazu.
              </p>
              <Link
                href="/unternehmen/kontakt"
                className="inline-block bg-accent text-white px-6 py-3 rounded-lg font-semibold hover:bg-accent-hover transition-colors"
              >
                Kontakt aufnehmen
              </Link>
            </div>
          </div>

          <div className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-lg">
            <Image
              src="/images/unternehmen/ueberuns_800.jpg"
              alt="Über uns - Fliesen Scheins und Beißel"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </>
  );
}

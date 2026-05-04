import PageHero from "@/components/PageHero";
import Link from "next/link";

export const metadata = {
  title: "Gewerblicher Bodenbelag - Fliesen Scheins & Beißel",
  description:
    "Strapazierfähige Fliesen für gewerbliche Räume, Büros und öffentliche Gebäude.",
};

export default function Gewerblich() {
  return (
    <>
      <PageHero
        title="Gewerblicher Bodenbelag"
        subtitle="Strapazierfähige Fliesenlösungen für gewerbliche Räume und öffentliche Gebäude."
      />

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="prose prose-lg max-w-3xl">
          <p className="text-text-light leading-relaxed mb-6">
            Im gewerblichen Bereich werden an Bodenbeläge höchste
            Anforderungen gestellt. Starke mechanische Belastung durch
            Publikumsverkehr, Transportmittel und schwere Gegenstände
            erfordern Fliesen mit hoher Abriebfestigkeit der Klasse 4
            oder 5. Feinsteinzeug mit durchgefärbtem Scherben bietet
            hier den Vorteil, dass auch bei Abrieb keine
            Farbunterschiede sichtbar werden.
          </p>
          <p className="text-text-light leading-relaxed mb-6">
            Je nach Branche gelten unterschiedliche Vorschriften für
            Rutschhemmung, chemische Beständigkeit und Hygiene.
            Gastronomie und Lebensmittelverarbeitung erfordern
            mindestens R12, während in Verkaufsräumen und Büros R9
            oder R10 genügt. Fliesen für gewerbliche Bereiche sind
            zudem resistent gegen aggressive Reinigungsmittel und
            können mit Hochdruckreinigern behandelt werden.
          </p>
          <p className="text-text-light leading-relaxed mb-6">
            Als erfahrener Fachbetrieb realisieren wir gewerbliche
            Fliesenprojekte termingerecht und in höchster Qualität.
            Von der Planung über die Materialauswahl bis zur
            fachgerechten Verlegung erhalten Sie bei uns alles aus
            einer Hand.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap gap-4">
          <Link
            href="/unternehmen/kontakt"
            className="inline-block bg-accent text-white px-8 py-3 rounded-lg font-semibold hover:bg-accent/90 transition-colors"
          >
            Kontaktieren Sie uns
          </Link>
          <Link
            href="/beratungswelt"
            className="inline-block border border-primary-dark text-primary-dark px-8 py-3 rounded-lg font-semibold hover:bg-primary-dark hover:text-white transition-colors"
          >
            Zurück zur Beratungswelt
          </Link>
        </div>
      </section>
    </>
  );
}

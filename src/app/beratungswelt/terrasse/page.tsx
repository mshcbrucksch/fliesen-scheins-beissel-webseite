import PageHero from "@/components/PageHero";
import Link from "next/link";

export const metadata = {
  title: "Terrasse - Fliesen Scheins & Beißel",
  description:
    "Frostbeständige Außenfliesen für Terrassen und Balkone.",
};

export default function Terrasse() {
  return (
    <>
      <PageHero
        title="Terrasse"
        subtitle="Frostbeständige Außenfliesen für schöne und langlebige Terrassen und Balkone."
      />

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="prose prose-lg max-w-3xl">
          <p className="text-text-light leading-relaxed mb-6">
            Terrassenfliesen müssen besonderen Anforderungen
            standhalten: Frost, Hitze, UV-Strahlung, Regen und
            mechanische Belastung wechseln sich im Jahresverlauf ab.
            Frostbeständiges Feinsteinzeug mit einer Wasseraufnahme
            von weniger als 0,5 Prozent ist für den Außenbereich die
            sicherste Wahl. Diese Fliesen nehmen kaum Wasser auf und
            können daher auch bei strengem Frost nicht platzen.
          </p>
          <p className="text-text-light leading-relaxed mb-6">
            Für die Terrasse stehen zahlreiche Optiken zur Verfügung:
            Natursteinoptik für ein mediterranes Flair, Holzoptik für
            warme Gemütlichkeit oder moderne Betonoptik für einen
            puristischen Look. Dickere Terrassenplatten ab 2 cm Stärke
            können auch auf Stelzlagern oder im Splittbett verlegt
            werden und bieten so flexible Gestaltungsmöglichkeiten.
            Eine Rutschhemmung von mindestens R11 sorgt auch bei Nässe
            für sicheren Halt.
          </p>
          <p className="text-text-light leading-relaxed mb-6">
            Lassen Sie sich von uns beraten, welche Terrassenfliesen am
            besten zu Ihrem Projekt passen. Wir berücksichtigen
            Untergrund, Gefälle, Drainageanforderungen und
            gestalterische Wünsche für ein optimales Ergebnis.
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

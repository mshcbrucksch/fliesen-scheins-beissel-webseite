import PageHero from "@/components/PageHero";
import Link from "next/link";

export const metadata = {
  title: "Küchenfliesen - Fliesen Scheins & Beißel",
  description:
    "Robuste und hygienische Fliesen für die Küche - pflegeleicht und stilvoll.",
};

export default function Kuechenfliesen() {
  return (
    <>
      <PageHero
        title="Küchenfliesen"
        subtitle="Robuste, hygienische und stilvolle Fliesen für die Küche."
      />

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="prose prose-lg max-w-3xl">
          <p className="text-text-light leading-relaxed mb-6">
            Die Küche stellt besondere Anforderungen an den Bodenbelag:
            Feuchtigkeit, Fettspritzer, herunterfallende Gegenstände
            und häufiges Reinigen gehören zum Alltag. Fliesen sind
            hier die ideale Wahl, denn sie sind wasserabweisend,
            fleckenresistent und lassen sich mühelos reinigen.
            Feinsteinzeugfliesen mit einer Rutschhemmung von mindestens
            R10 bieten dabei die optimale Kombination aus Sicherheit
            und Pflegeleichtigkeit.
          </p>
          <p className="text-text-light leading-relaxed mb-6">
            Als Küchenrückwand sind Fliesen ebenfalls eine
            hervorragende Lösung. Ob klassische Metro-Fliesen, moderne
            Großformate oder dekorative Mosaikmuster - der
            Fliesenspiegel schützt die Wand zuverlässig vor Spritzern
            und lässt sich einfach sauber halten. Großformatige
            Fliesen mit minimalen Fugen erleichtern die Reinigung
            zusätzlich.
          </p>
          <p className="text-text-light leading-relaxed mb-6">
            Wir beraten Sie zur Auswahl der richtigen Küchenfliesen
            und stimmen Boden- und Wandfliesen harmonisch aufeinander
            ab. Besuchen Sie unsere Ausstellung und lassen Sie sich
            von den Möglichkeiten begeistern.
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

import PageHero from "@/components/PageHero";
import Link from "next/link";

export const metadata = {
  title: "Eingangsbereich - Fliesen Scheins & Beißel",
  description:
    "Robuste und repräsentative Fliesen für Eingangsbereiche und Foyers.",
};

export default function Eingangsbereich() {
  return (
    <>
      <PageHero
        title="Eingangsbereich"
        subtitle="Robuste und repräsentative Fliesen für einen einladenden ersten Eindruck."
      />

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="prose prose-lg max-w-3xl">
          <p className="text-text-light leading-relaxed mb-6">
            Der Eingangsbereich ist die Visitenkarte Ihres Zuhauses oder
            Ihres Unternehmens. Hier benötigen Sie einen Bodenbelag,
            der nicht nur optisch überzeugt, sondern auch extremen
            Belastungen standhält. Feuchtigkeit, Schmutz, Streusalz
            und hohe Begehfrequenz stellen besondere Anforderungen an
            Material und Oberfläche. Feinsteinzeugfliesen mit hoher
            Abriebfestigkeit und ausreichender Rutschhemmung sind die
            optimale Lösung.
          </p>
          <p className="text-text-light leading-relaxed mb-6">
            Für den Eingangsbereich empfehlen wir Fliesen mit einer
            Rutschhemmung von mindestens R10, bei Übergängen zum
            Außenbereich auch R11. Dunkle Töne und strukturierte
            Oberflächen kaschieren Verschmutzungen geschickt und
            reduzieren den Pflegeaufwand. Großformatige Fliesen
            lassen den Eingangsbereich zudem großzügiger wirken.
          </p>
          <p className="text-text-light leading-relaxed mb-6">
            Wir planen Ihren Eingangsbereich individuell und
            berücksichtigen dabei Funktionalität, Sicherheit und
            Design gleichermaßen. Von der Materialauswahl bis zur
            fachgerechten Verlegung sind wir Ihr kompetenter Partner.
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

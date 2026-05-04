import PageHero from "@/components/PageHero";
import Link from "next/link";

export const metadata = {
  title: "Moderne Fliesen - Fliesen Scheins & Beißel",
  description:
    "Entdecken Sie die neuesten Trends und Innovationen in der Fliesenwelt.",
};

export default function ModerneFliesen() {
  return (
    <>
      <PageHero
        title="Moderne Fliesen"
        subtitle="Entdecken Sie die neuesten Trends und Innovationen in der Fliesenwelt."
      />

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="prose prose-lg max-w-3xl">
          <p className="text-text-light leading-relaxed mb-6">
            Die Fliesenbranche hat in den letzten Jahren eine beeindruckende
            Entwicklung durchgemacht. Moderne Fliesen vereinen innovative
            Fertigungstechnologien mit zeitlosem Design und bieten nahezu
            grenzenlose Gestaltungsmöglichkeiten. Von großformatigen
            Fliesen mit hauchdunner Stärke bis hin zu Oberflächen, die
            täuschend echt Holz, Beton oder Naturstein imitieren - die
            Vielfalt ist so groß wie nie zuvor.
          </p>
          <p className="text-text-light leading-relaxed mb-6">
            Digitale Drucktechniken ermöglichen fotorealistische
            Oberflächenstrukturen, während rektifizierte Kanten minimale
            Fugenbreiten erlauben und so großzügige, einheitliche
            Flächen entstehen lassen. Auch im Bereich Nachhaltigkeit
            setzen moderne Fliesen neue Maßstäbe: Recycelte Materialien,
            energieeffiziente Produktion und eine extrem lange Lebensdauer
            machen sie zu einem umweltbewussten Baustoff.
          </p>
          <p className="text-text-light leading-relaxed mb-6">
            Lassen Sie sich von uns beraten und entdecken Sie, wie moderne
            Fliesen Ihre Räume in einzigartige Wohnerlebnisse verwandeln
            können. In unserer Ausstellung zeigen wir Ihnen die
            aktuellsten Kollektionen führender Hersteller.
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

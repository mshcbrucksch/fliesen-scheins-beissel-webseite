import PageHero from "@/components/PageHero";
import Link from "next/link";

export const metadata = {
  title: "Wohnräume - Fliesen Scheins & Beißel",
  description:
    "Fliesen für Wohnzimmer, Schlafzimmer und Flur - behaglich und pflegeleicht.",
};

export default function Wohnraeume() {
  return (
    <>
      <PageHero
        title="Wohnräume"
        subtitle="Fliesen für Wohnzimmer, Schlafzimmer und Flur - behaglich, pflegeleicht und stilsicher."
      />

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="prose prose-lg max-w-3xl">
          <p className="text-text-light leading-relaxed mb-6">
            Fliesen in Wohnräumen sind längst keine Seltenheit mehr.
            Dank moderner Fertigungstechniken gibt es heute Fliesen in
            warmer Holzoptik, edler Steinoptik oder in puristischem
            Betonlook, die eine wohnliche Atmosphäre schaffen und
            gleichzeitig die praktischen Vorteile eines keramischen
            Belags bieten. In Kombination mit einer Fußbodenheizung
            sorgen Fliesen für angenehme Wärme unter den Füßen.
          </p>
          <p className="text-text-light leading-relaxed mb-6">
            Im Wohnzimmer überzeugen großformatige Fliesen mit
            wenigen Fugen und einer großzügigen Flächenwirkung. Im
            Schlafzimmer schaffen Fliesen in Holzoptik eine natürliche,
            beruhigende Stimmung. Der Flur als stark frequentierter
            Bereich profitiert von der hohen Abriebfestigkeit
            keramischer Beläge - Kratzer und Verschleiß gehören
            der Vergangenheit an.
          </p>
          <p className="text-text-light leading-relaxed mb-6">
            Gerne zeigen wir Ihnen in unserer Ausstellung, wie
            vielfältig Fliesen in Wohnräumen eingesetzt werden
            können. Lassen Sie sich inspirieren und finden Sie den
            perfekten Belag für Ihr Zuhause.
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

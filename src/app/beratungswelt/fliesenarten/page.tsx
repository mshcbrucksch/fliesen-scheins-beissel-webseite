import PageHero from "@/components/PageHero";
import Link from "next/link";

export const metadata = {
  title: "Fliesenarten - Fliesen Scheins & Beißel",
  description:
    "Steingut, Steinzeug, Feinsteinzeug, Naturstein und Mosaik - die wichtigsten Fliesenarten im Überblick.",
};

export default function Fliesenarten() {
  return (
    <>
      <PageHero
        title="Fliesenarten"
        subtitle="Steingut, Steinzeug, Feinsteinzeug, Naturstein und Mosaik - für jeden Einsatzbereich die richtige Fliese."
      />

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="prose prose-lg max-w-3xl">
          <p className="text-text-light leading-relaxed mb-6">
            Die Welt der Fliesen ist vielfältig und bietet für jeden
            Anwendungsbereich das passende Material. Steingutfliesen
            werden bei niedrigeren Temperaturen gebrannt und eignen sich
            hervorragend als Wandfliesen im Innenbereich. Steinzeugfliesen
            sind dichter und frostbeständig, was sie auch für
            Außenbereiche qualifiziert. Feinsteinzeug entsteht bei
            besonders hohen Temperaturen und zeichnet sich durch minimale
            Wasseraufnahme und extreme Härte aus.
          </p>
          <p className="text-text-light leading-relaxed mb-6">
            Natursteinfliesen wie Marmor, Granit, Schiefer oder Travertin
            bringen die einzigartige Schönheit natürlicher Materialien
            in Ihre Räume. Jede Platte ist ein Unikat mit
            individueller Maserung und Farbgebung. Mosaikfliesen
            ermöglichen besonders kreative Gestaltungen und sind ideal
            für geschwungene Flächen, Bordürenmuster und dekorative
            Akzente in Bad und Küche.
          </p>
          <p className="text-text-light leading-relaxed mb-6">
            In unserer Ausstellung präsentieren wir Ihnen alle
            Fliesenarten in zahlreichen Formaten, Farben und
            Oberflächen. Unsere Fachberater helfen Ihnen, das ideale
            Material für Ihr Projekt zu finden - abgestimmt auf
            Nutzung, Optik und Budget.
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

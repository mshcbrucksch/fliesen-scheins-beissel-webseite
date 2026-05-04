import PageHero from "@/components/PageHero";
import Link from "next/link";

export const metadata = {
  title: "Krankenhaus-Fliesen - Fliesen Scheins & Beißel",
  description:
    "Hygienische Fliesenlösungen für Krankenhäuser, Arztpraxen und medizinische Einrichtungen.",
};

export default function Krankenhaus() {
  return (
    <>
      <PageHero
        title="Krankenhaus-Fliesen"
        subtitle="Hygienische Fliesenlösungen für höchste Anforderungen in medizinischen Einrichtungen."
      />

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="prose prose-lg max-w-3xl">
          <p className="text-text-light leading-relaxed mb-6">
            In Krankenhäusern, Arztpraxen und Pflegeeinrichtungen gelten
            strengste Hygieneanforderungen an Boden- und Wandbeläge.
            Keramische Fliesen erfüllen diese Anforderungen in idealer
            Weise: Ihre geschlossene, porenfreie Oberfläche bietet
            Keimen und Bakterien keinen Nährboden und lässt sich mit
            desinfizierenden Reinigungsmitteln problemlos behandeln.
            Zudem sind Fliesen beständig gegen chemische Substanzen
            und aggressive Desinfektionsmittel.
          </p>
          <p className="text-text-light leading-relaxed mb-6">
            Für den Einsatz in medizinischen Einrichtungen empfehlen
            sich Fliesen mit antimikrobieller Oberfläche, die aktiv
            das Keimwachstum hemmen. Hohlkehlen und spezielle
            Wandanschlüsse verhindern Feuchtigkeitsansammlungen in
            den Übergangsbereichen. Die Fugenmörtel sollten
            ebenfalls antimikrobiell ausgerüstet und säurefest sein,
            um eine durchgehend hygienische Fläche zu gewährleisten.
          </p>
          <p className="text-text-light leading-relaxed mb-6">
            Wir verfügen über umfangreiche Erfahrung in der
            Ausstattung medizinischer Einrichtungen und kennen die
            geltenden Normen und Vorschriften. Sprechen Sie uns an
            für eine fachkundige Beratung und Planung.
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

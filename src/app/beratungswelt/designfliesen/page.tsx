import PageHero from "@/components/PageHero";
import Link from "next/link";

export const metadata = {
  title: "Designfliesen - Fliesen Scheins & Beißel",
  description:
    "Einzigartige Designs für individuelle Raumgestaltung.",
};

export default function Designfliesen() {
  return (
    <>
      <PageHero
        title="Designfliesen"
        subtitle="Einzigartige Designs für individuelle Raumgestaltung."
      />

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="prose prose-lg max-w-3xl">
          <p className="text-text-light leading-relaxed mb-6">
            Designfliesen setzen kreative Akzente und machen jeden Raum
            zu etwas Besonderem. Ob geometrische Muster, florale
            Motive, dreidimensionale Strukturen oder künstlerische
            Dekore - Designfliesen bieten grenzenlose Möglichkeiten
            der Raumgestaltung. Sie verwandeln Wände und Böden in
            individuelle Kunstwerke und spiegeln den persönlichen Stil
            der Bewohner wider.
          </p>
          <p className="text-text-light leading-relaxed mb-6">
            Moderne Fertigungstechniken wie der digitale Inkjet-Druck
            ermöglichen heute Designs von unglaublicher Detailtreue
            und Farbbrillanz. Von Retro-Looks inspiriert durch
            historische Zementfliesen über minimalistische
            Betonoptiken bis hin zu lebhaften Farbkompositionen -
            Designfliesen sind so vielfältig wie die Geschmäcker
            ihrer Nutzer. Besonders beliebt sind aktuell großformatige
            Fliesen mit Terrazzo-Optik und handwerklich anmutende
            Fliesen mit unregelmäßigen Oberflächen.
          </p>
          <p className="text-text-light leading-relaxed mb-6">
            Entdecken Sie in unserer Ausstellung eine kuratierte
            Auswahl an Designfliesen führender Hersteller. Unsere
            Fachberater unterstützen Sie bei der Kombination
            verschiedener Formate und Dekore für ein stimmiges
            Gesamtkonzept.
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

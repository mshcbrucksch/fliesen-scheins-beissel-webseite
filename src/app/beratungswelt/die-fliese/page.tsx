import PageHero from "@/components/PageHero";
import Link from "next/link";

export const metadata = {
  title: "Die Fliese - Fliesen Scheins & Beißel",
  description:
    "Ein vielseitiger Bodenbelag mit langer Tradition und modernem Design.",
};

export default function DieFliese() {
  return (
    <>
      <PageHero
        title="Die Fliese"
        subtitle="Ein vielseitiger Bodenbelag mit langer Tradition und modernem Design."
      />

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="prose prose-lg max-w-3xl">
          <p className="text-text-light leading-relaxed mb-6">
            Die Fliese gehört zu den ältesten Baumaterialien der
            Menschheit. Bereits vor Jahrtausenden wurden keramische
            Platten zur Gestaltung von Wänden und Böden verwendet.
            Heute ist die Fliese ein Hightech-Produkt, das durch
            modernste Brennverfahren und innovative Materialzusammensetzungen
            überzeugt. Ob im Bad, in der Küche, im Wohnzimmer oder
            auf der Terrasse - Fliesen sind überall dort die erste Wahl,
            wo Langlebigkeit und Pflegeleichtigkeit gefragt sind.
          </p>
          <p className="text-text-light leading-relaxed mb-6">
            Keramische Fliesen werden aus natürlichen Rohstoffen wie Ton,
            Quarz und Feldspat hergestellt und bei hohen Temperaturen
            gebrannt. Dieser Prozess verleiht ihnen ihre charakteristische
            Härte und Widerstandsfähigkeit. Je nach Brenntemperatur und
            Zusammensetzung entstehen unterschiedliche Fliesenarten mit
            spezifischen Eigenschaften für verschiedenste
            Einsatzbereiche.
          </p>
          <p className="text-text-light leading-relaxed mb-6">
            Als Ihr Fachbetrieb beraten wir Sie umfassend zu allen
            Aspekten rund um die Fliese - von der Materialwahl über
            das passende Format bis hin zur fachgerechten Verlegung.
            Besuchen Sie unsere Ausstellung und erleben Sie die
            Vielfalt keramischer Beläge hautnah.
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

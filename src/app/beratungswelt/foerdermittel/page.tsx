import PageHero from "@/components/PageHero";
import Link from "next/link";

export const metadata = {
  title: "Fördermittel - Fliesen Scheins & Beißel",
  description: "Informationen zu öffentlichen Fördermitteln für Sanierungen und barrierefreie Umbauten.",
};

export default function Foerdermittel() {
  return (
    <>
      <PageHero title="Fördermittel" subtitle="Öffentliche Fördermittel für Ihre Sanierung" />
      <section className="max-w-3xl mx-auto px-4 py-16">
        <div className="bg-white rounded-xl shadow-md p-8 space-y-6">
          <p className="text-text-light leading-relaxed">
            Für viele Sanierungs- und Umbaumaßnahmen stehen öffentliche Fördermittel zur Verfügung. Insbesondere für den barrierefreien Umbau von Bädern und Wohnräumen gibt es attraktive Zuschüsse und zinsgünstige Kredite.
          </p>
          <p className="text-text-light leading-relaxed">
            Wir informieren Sie gerne über aktuelle Förderprogramme der KfW, des BAFA und der Länder. Ob Investitionszuschuss, Steuerbonus oder Pflegekassen-Zuschuss — gemeinsam finden wir die passende Förderung für Ihr Projekt.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <Link href="/unternehmen/kontakt" className="bg-accent text-white px-6 py-3 rounded-lg font-semibold hover:bg-accent-hover transition-colors">
              Kontaktieren Sie uns
            </Link>
            <Link href="/beratungswelt" className="text-accent font-semibold hover:underline flex items-center">
              Zurück zur Beratungswelt
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

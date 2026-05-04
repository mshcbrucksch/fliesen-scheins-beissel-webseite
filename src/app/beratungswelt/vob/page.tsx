import PageHero from "@/components/PageHero";
import Link from "next/link";

export const metadata = {
  title: "VOB - Fliesen Scheins & Beißel",
  description: "Informationen zur Vergabe- und Vertragsordnung für Bauleistungen (VOB).",
};

export default function VOB() {
  return (
    <>
      <PageHero title="VOB" subtitle="Vergabe- und Vertragsordnung für Bauleistungen" />
      <section className="max-w-3xl mx-auto px-4 py-16">
        <div className="bg-white rounded-xl shadow-md p-8 space-y-6">
          <p className="text-text-light leading-relaxed">
            Die VOB (Vergabe- und Vertragsordnung für Bauleistungen) regelt die Vergabe und Durchführung von Bauaufträgen. Als Fachbetrieb arbeiten wir selbstverständlich nach den Vorgaben der VOB und gewährleisten damit höchste Qualitätsstandards bei allen Projekten.
          </p>
          <p className="text-text-light leading-relaxed">
            Für unsere Kunden bedeutet das: klare Leistungsbeschreibungen, transparente Kalkulation, termingerechte Ausführung und eine saubere Abnahme nach den geltenden technischen Regeln. Gerne beraten wir Sie zu Ihren Rechten und Pflichten bei Bauvorhaben.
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

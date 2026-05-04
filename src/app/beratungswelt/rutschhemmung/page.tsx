import PageHero from "@/components/PageHero";
import Link from "next/link";

export const metadata = {
  title: "Rutschhemmung - Fliesen Scheins & Beißel",
  description:
    "Alles über Rutschhemmungsklassen R9 bis R13 und Bewertungsgruppen A bis C für sichere Fliesenböden.",
};

export default function Rutschhemmung() {
  return (
    <>
      <PageHero
        title="Rutschhemmung"
        subtitle="Rutschhemmungsklassen R9 bis R13 und Bewertungsgruppen A bis C für maximale Sicherheit."
      />

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="prose prose-lg max-w-3xl">
          <p className="text-text-light leading-relaxed mb-6">
            Die Rutschhemmung von Fliesen ist ein entscheidendes
            Sicherheitskriterium, das insbesondere in gewerblichen
            Bereichen, Nasszonen und öffentlichen Gebäuden eine
            wichtige Rolle spielt. Die Einteilung erfolgt nach DIN 51130
            in die Klassen R9 bis R13, wobei R9 die geringste und R13
            die höchste Rutschhemmung darstellt. Für Barfußbereiche
            wie Schwimmbadumgänge oder Duschen gilt zusätzlich die
            Bewertung nach DIN 51097 mit den Gruppen A, B und C.
          </p>
          <p className="text-text-light leading-relaxed mb-6">
            Die Wahl der richtigen Rutschhemmungsklasse hängt vom
            Einsatzbereich ab: In Wohnräumen genügt in der Regel R9,
            während Küchenbereiche in der Gastronomie mindestens R12
            erfordern. Ölindustrie und stark beanspruchte
            Produktionsstätten benötigen R13. Im Barfußbereich ist
            Gruppe A für trockene Bereiche geeignet, Gruppe B für
            nasse Bereiche und Gruppe C für Bereiche mit starkem
            Wasserzufluss wie Durchschreitebecken.
          </p>
          <p className="text-text-light leading-relaxed mb-6">
            Wir beraten Sie gerne bei der Auswahl der richtigen
            Rutschhemmung für Ihr Projekt. Die Einhaltung der
            Vorschriften schützt nicht nur vor Unfällen, sondern ist
            auch eine rechtliche Anforderung in vielen Bereichen.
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

import PageHero from "@/components/PageHero";
import Link from "next/link";

export const metadata = {
  title: "Fliesen verlegen - Fliesen Scheins & Beißel",
  description: "Professionelle Fliesenverlegung durch erfahrene Fachhandwerker.",
};

export default function Verlegen() {
  return (
    <>
      <PageHero title="Fliesen verlegen" subtitle="Professionelle Verlegung durch erfahrene Fachhandwerker" />
      <section className="max-w-3xl mx-auto px-4 py-16">
        <div className="bg-white rounded-xl shadow-md p-8 space-y-6">
          <p className="text-text-light leading-relaxed">
            Die fachgerechte Verlegung ist entscheidend für ein langlebiges und schönes Ergebnis. Unsere erfahrenen Fliesenleger beherrschen alle modernen Verlegetechniken — vom klassischen Mörtelbett bis zum Dünnbettverfahren.
          </p>
          <p className="text-text-light leading-relaxed">
            Ob Großformate, Mosaikfliesen, diagonale Verlegung oder aufwändige Muster — wir setzen Ihre Wünsche präzise und termingerecht um. Dabei achten wir auf perfekte Fugenbilder, saubere Schnitte und eine einwandfreie Abdichtung.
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

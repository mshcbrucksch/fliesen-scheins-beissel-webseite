import PageHero from "@/components/PageHero";
import Link from "next/link";

export const metadata = {
  title: "Barrierefrei - Fliesen Scheins & Beißel",
  description: "Rutschsichere und barrierefreie Fliesenlösungen für jedes Zuhause.",
};

export default function Barrierefrei() {
  return (
    <>
      <PageHero title="Barrierefrei" subtitle="Rutschsichere und barrierefreie Lösungen für jedes Zuhause" />
      <section className="max-w-3xl mx-auto px-4 py-16">
        <div className="bg-white rounded-xl shadow-md p-8 space-y-6">
          <p className="text-text-light leading-relaxed">
            Barrierefreies Wohnen gewinnt zunehmend an Bedeutung. Ob altersgerechter Umbau oder vorausschauende Planung — mit den richtigen Fliesen schaffen Sie sichere und komfortable Wohnräume für alle Lebenslagen.
          </p>
          <p className="text-text-light leading-relaxed">
            Rutschhemmende Fliesen mit den Bewertungsgruppen R10 bis R13 bieten optimalen Halt, auch bei Nässe. Bodengleiche Duschen, schwellenlose Übergänge und griffige Oberflächen ermöglichen uneingeschränkte Bewegungsfreiheit. Wir beraten Sie gerne zu den verschiedenen Möglichkeiten und den passenden Fördermitteln.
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

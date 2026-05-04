import PageHero from "@/components/PageHero";
import Link from "next/link";

export const metadata = {
  title: "Marmor & Granit - Fliesen Scheins & Beißel",
  description:
    "Edle Natursteinfliesen aus Marmor und Granit für zeitlose Eleganz in Ihren Räumen.",
};

export default function MarmorGranit() {
  return (
    <>
      <PageHero
        title="Marmor & Granit"
        subtitle="Edle Natursteinfliesen für zeitlose Eleganz und natürliche Schönheit."
      />

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="prose prose-lg max-w-3xl">
          <p className="text-text-light leading-relaxed mb-6">
            Marmor und Granit gehören zu den edelsten Natursteinen und
            verleihen jedem Raum eine besondere Atmosphäre. Marmor
            besticht durch seine feine Maserung und die warme, lebendige
            Ausstrahlung. Von strahlendem Weiß über sanfte Beigetöne
            bis hin zu dramatischem Schwarz bietet Marmor eine
            beeindruckende Farbpalette. Er eignet sich hervorragend
            für repräsentative Eingangsbereiche, elegante Bäder und
            stilvolle Wohnräume.
          </p>
          <p className="text-text-light leading-relaxed mb-6">
            Granit hingegen überzeugt durch seine außergewöhnliche
            Härte und Widerstandsfähigkeit. Als einer der härtesten
            Natursteine ist er besonders strapazierfähig und eignet
            sich ideal für stark beanspruchte Böden,
            Küchenarbeitsplatten und Außenbereiche. Seine
            kristalline Struktur verleiht ihm eine zeitlose Eleganz,
            die sich sowohl in klassischen als auch in modernen
            Interieurs harmonisch einfügt.
          </p>
          <p className="text-text-light leading-relaxed mb-6">
            Beide Natursteine erfordern eine fachgerechte Verlegung und
            Pflege, um ihre Schönheit dauerhaft zu erhalten. Wir
            beraten Sie umfassend zur Auswahl, Verlegung und
            Imprägnierung Ihrer Natursteinfliesen.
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

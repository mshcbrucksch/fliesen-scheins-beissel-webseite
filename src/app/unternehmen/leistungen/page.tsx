import Image from "next/image";
import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Leistungen - Fliesen Scheins & Beißel",
  description: "Unser Leistungsspektrum - Gute Qualität, fachliches Know-how und Ideenreichtum.",
};

const leistungen = [
  {
    nr: "01",
    title: "Fliesen- und Natursteinhandel",
    desc: "Sie erhalten bei uns kompetente Beratung von geschultem Fachpersonal. Wir beraten Sie bei der Auswahl und unterstützen Sie mit Tipps für die Verarbeitung unserer Produkte.",
  },
  {
    nr: "02",
    title: "Neuverlegung, Sanierungen und Umbauten",
    desc: "Sie haben höchste Ansprüche an Qualität, Design, Komfort, Haltbarkeit und Funktionalität? Wir bieten Ihnen eine saubere, schnelle und kostengünstige Abwicklung.",
  },
  {
    nr: "03",
    title: "Verlegung von Wandfliesen und Bodenfliesen",
    desc: "Durch unsere erfahrene Verlegeabteilung sind wir natürlich immer mit den neuesten Materialien und Verlegearten vertraut.",
  },
  {
    nr: "04",
    title: "Fliesenbeläge für Treppen, Balkone und Terrassen",
    desc: "Heute können wir auf innovative Lösungen zurückgreifen, die Fliesenbeläge auch im Außenbereich sicher vor Schäden schützen.",
  },
  {
    nr: "05",
    title: "Fugenarbeiten",
    desc: "Setzen Sie sich einfach mit uns in Verbindung, sobald die ersten Ablösungen sichtbar sind. Wir kümmern uns um Ihre Wartungsfugen.",
  },
  {
    nr: "06",
    title: "Estrich, Zementestrich und Kunstharzestrich",
    desc: "Im Wesentlichen können Sie sich für eine der folgenden vier Estricharten entscheiden: den Trocken-, Anhydrit-, Fließ- oder Zement-Estrich.",
  },
  {
    nr: "07",
    title: "Trockenbau",
    desc: "Bei der Trockenbauweise werden keine Baustoffe wie Mörtel, Zementestrich, Beton oder Putz für den Innenausbau benötigt.",
  },
  {
    nr: "08",
    title: "Sanitärarbeiten",
    desc: "Badgestaltung, Baddesign, Sanitärkeramik, Komplettbad-Lösungen, Duschabtrennungen, Individuallösungen, Handel und Montage, Wellnessbäder, barrierefreie Bäder, Armaturen, behindertengerechte Bäder.",
  },
  {
    nr: "09",
    title: "Ausführung gewerblicher und öffentlicher Fliesenarbeiten",
    desc: "Sie suchen einen zuverlässigen Partner zur Realisierung gewerblicher Objekte? Termingerechte, saubere und technisch einwandfreie Umsetzung sind für uns selbstverständlich.",
  },
  {
    nr: "10",
    title: "Beratungswelt",
    desc: "Inspirationen, Tools, Vorteile, Trends und spezialisierte Anwendungsbereiche rund um das Thema Fliesen.",
  },
];

export default function Leistungen() {
  return (
    <>
      <PageHero
        title="Unser Leistungsspektrum."
        subtitle="Gute Qualität, fachliches Know-how und Ideenreichtum zeichnen uns aus."
      />

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-start mb-16">
          <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-lg">
            <Image
              src="/images/unternehmen/leistungen_800.jpg"
              alt="Unsere Leistungen"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-text-light text-lg leading-relaxed mb-4">
              Gute Qualität, fachliches Know-how und Ideenreichtum zeichnen uns
              aus. Dies konnten wir schon in zahlreichen Bauprojekten unter
              Beweis stellen. Wir bieten Ihnen dabei eine große Vielfalt an
              Leistungen - von der Produktberatung und -auswahl bis zum fertigen
              Projekt begleiten wir Sie mit Rat und Tat.
            </p>
            <p className="text-text-light text-lg leading-relaxed">
              In zahlreichen repräsentativen Bauvorhaben konnten wir unsere
              Stärken und Qualitäten demonstrieren. Qualität, Pünktlichkeit,
              Zuverlässigkeit und Ideenreichtum sind für uns selbstverständlich.
              Überzeugen Sie sich bei Ihrem nächsten Bauvorhaben von unserer
              fachlich sehr guten Handwerksarbeit.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {leistungen.map((l) => (
            <div
              key={l.nr}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow border-l-4 border-accent"
            >
              <span className="text-accent text-3xl font-bold">{l.nr}</span>
              <h3 className="text-lg font-bold text-primary-dark mt-2 mb-2">
                {l.title}
              </h3>
              <p className="text-text-light text-sm">{l.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

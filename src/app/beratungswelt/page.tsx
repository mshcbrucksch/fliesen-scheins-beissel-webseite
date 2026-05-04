import Link from "next/link";
import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Beratungswelt - Fliesen Scheins & Beißel",
  description: "Unsere Beratungswelt - Alles rund um Fliesen, Verlegung und Gestaltung.",
};

const categories = [
  { href: "/beratungswelt/inspirationen", title: "Inspirationen + Tools", desc: "Fliesen-Konfigurator, Bad-Planer und mehr" },
  { href: "/beratungswelt/vorteile", title: "Fliesen Vorteile", desc: "Hygienisch, robust und energieeffizient" },
  { href: "/beratungswelt/moderne-fliesen", title: "Moderne Fliesen", desc: "Aktuelle Trends und Designs" },
  { href: "/beratungswelt/die-fliese", title: "Die Fliese", desc: "Wissenswertes über Fliesen" },
  { href: "/beratungswelt/rutschhemmung", title: "Rutschhemmung", desc: "Sicherheit durch rutschhemmende Oberflächen" },
  { href: "/beratungswelt/fliesenarten", title: "Fliesenarten", desc: "Von Keramik bis Feinsteinzeug" },
  { href: "/beratungswelt/marmor-granit", title: "Marmor & Granit", desc: "Edle Natursteine für Ihr Zuhause" },
  { href: "/beratungswelt/designfliesen", title: "Designfliesen", desc: "Individuelle Designs für besondere Räume" },
  { href: "/beratungswelt/bad", title: "Fliesen Bad", desc: "Fliesen für Ihr Traumbad" },
  { href: "/beratungswelt/wohnraeume", title: "Wohnräume", desc: "Fliesen für Wohn- und Schlafräume" },
  { href: "/beratungswelt/kuechenfliesen", title: "Küchenfliesen", desc: "Funktionale und schöne Küchenfliesen" },
  { href: "/beratungswelt/eingangsbereich", title: "Eingangsbereich", desc: "Repräsentative Fliesen für den Eingang" },
  { href: "/beratungswelt/terrasse", title: "Terrasse", desc: "Frostbeständige Außenfliesen" },
  { href: "/beratungswelt/gewerblich", title: "Gewerblich", desc: "Strapazierfähige Fliesen für Gewerbe" },
  { href: "/beratungswelt/krankenhaus", title: "Krankenhaus", desc: "Hygienische Fliesen für medizinische Bereiche" },
  { href: "/beratungswelt/barrierefrei", title: "Barrierefrei", desc: "Rutschsichere und barrierefreie Lösungen" },
  { href: "/beratungswelt/verlegen", title: "Verlegen", desc: "Professionelle Verlegetechniken" },
  { href: "/beratungswelt/bad-schluesselfertig", title: "Bad schlüsselfertig", desc: "Komplettlösungen für Ihr Bad" },
  { href: "/beratungswelt/vob", title: "VOB", desc: "Vergabe- und Vertragsordnung für Bauleistungen" },
  { href: "/beratungswelt/foerdermittel", title: "Fördermittel", desc: "Staatliche Förderungen nutzen" },
];

export default function Beratungswelt() {
  return (
    <>
      <PageHero
        title="Beratungswelt"
        subtitle="Alles rund um Fliesen, Verlegung und Gestaltung"
      />

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.title}
              href={cat.href}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border-l-4 border-accent"
            >
              <h3 className="text-lg font-bold text-primary-dark mb-2">
                {cat.title}
              </h3>
              <p className="text-text-light text-sm">{cat.desc}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

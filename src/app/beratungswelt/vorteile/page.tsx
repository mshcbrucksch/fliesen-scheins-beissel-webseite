import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Fliesen Vorteile - Fliesen Scheins & Beißel",
  description: "Fliesen haben viele Vorteile - hygienisch, allergiarm, robust, emissionsfrei und energieeffizient.",
};

const vorteile = [
  {
    title: "Hygienisch",
    desc: "Fliesen sind leicht zu reinigen und bieten Bakterien und Keimen keinen Nährboden. Die glatte Oberfläche lässt sich mühelos sauber halten.",
    icon: (
      <svg className="w-12 h-12 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: "Allergiarm",
    desc: "Fliesen sind ideal für Allergiker. Sie binden weder Staub noch Milben und sorgen so für ein gesundes Raumklima.",
    icon: (
      <svg className="w-12 h-12 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
  {
    title: "Robust",
    desc: "Fliesen sind extrem widerstandsfähig gegen mechanische Belastung, Kratzer und Abrieb. Sie behalten ihre Schönheit über viele Jahre.",
    icon: (
      <svg className="w-12 h-12 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Emissionsfrei",
    desc: "Fliesen geben keine Schadstoffe an die Raumluft ab. Sie bestehen aus natürlichen Materialien und sind frei von chemischen Ausdünstungen.",
    icon: (
      <svg className="w-12 h-12 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Energieeffizient",
    desc: "Fliesen speichern Wärme und geben sie gleichmäßig ab. In Kombination mit einer Fußbodenheizung sind sie besonders energieeffizient.",
    icon: (
      <svg className="w-12 h-12 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
];

export default function Vorteile() {
  return (
    <>
      <PageHero
        title="Fliesen Vorteile"
        subtitle="Fliesen haben viele Vorteile"
      />

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {vorteile.map((v) => (
            <div
              key={v.title}
              className="bg-white rounded-xl shadow-md p-8 hover:shadow-lg transition-shadow"
            >
              <div className="mb-4">{v.icon}</div>
              <h3 className="text-xl font-bold text-primary-dark mb-3">
                {v.title}
              </h3>
              <p className="text-text-light leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

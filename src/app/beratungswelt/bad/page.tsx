import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Fliesen im Bad - Fliesen Scheins & Beißel",
  description: "Mit Fliesen Scheins & Beißel zu Ihrem Traumbad.",
};

const fliesenTypen = [
  {
    title: "Keramik",
    desc: "Klassische Keramikfliesen sind vielseitig einsetzbar und in unzähligen Designs verfügbar.",
  },
  {
    title: "Feinsteinzeug",
    desc: "Besonders strapazierfähig und mit geringer Wasseraufnahme ideal für Nassbereiche.",
  },
  {
    title: "Betonoptik",
    desc: "Moderne Betonoptik-Fliesen verleihen Ihrem Bad einen industriellen Charme.",
  },
  {
    title: "Naturstein",
    desc: "Edle Naturstein-Fliesen für ein luxuriöses und zeitloses Badezimmer.",
  },
];

export default function Bad() {
  return (
    <>
      <PageHero
        title="Fliesen im Bad"
        subtitle="Mit Fliesen Scheins & Beißel zu Ihrem Traumbad"
      />

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="max-w-3xl mb-16">
          <h2 className="text-3xl font-bold text-primary-dark mb-6">
            Ihr Traumbad beginnt hier
          </h2>
          <p className="text-text-light text-lg leading-relaxed mb-4">
            Fliesen sind der ideale Belag für Ihr Badezimmer. Sie sind
            wasserbeständig, hygienisch und in unzähligen Designs erhältlich.
            Wir beraten Sie gerne bei der Auswahl der perfekten Fliesen für
            Ihr Traumbad.
          </p>
          <p className="text-text-light text-lg leading-relaxed">
            Bei der Auswahl Ihrer Badfliesen sollten Sie auf Rutschhemmung,
            Wasseraufnahme und die optische Raumwirkung achten. Helle Fliesen
            lassen kleine Bäder größer wirken, während großformatige Fliesen
            eine ruhige Optik erzeugen.
          </p>
        </div>

        <h2 className="text-3xl font-bold text-primary-dark mb-8">
          Beliebte Fliesentypen fürs Bad
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {fliesenTypen.map((typ) => (
            <div
              key={typ.title}
              className="bg-white rounded-xl shadow-md p-6 border-t-4 border-accent"
            >
              <h3 className="text-lg font-bold text-primary-dark mb-2">
                {typ.title}
              </h3>
              <p className="text-text-light text-sm">{typ.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl shadow-md p-8">
          <h2 className="text-2xl font-bold text-primary-dark mb-4">
            Auswahlkriterien
          </h2>
          <div className="grid md:grid-cols-2 gap-6 text-text-light">
            <div>
              <h3 className="font-semibold text-primary-dark mb-2">
                Vorteile von Fliesen im Bad
              </h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-accent mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Wasserbeständig und pflegeleicht
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-accent mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Hygienisch und schimmelresistent
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-accent mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Langlebig und wertbeständig
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-primary-dark mb-2">
                Optische Raumwirkung
              </h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-accent mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Helle Farben vergrößern optisch
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-accent mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Großformate für ruhige Optik
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-accent mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Akzentwände als Blickfang
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

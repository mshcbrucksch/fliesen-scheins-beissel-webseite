import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Malvorlagen - Fliesen Scheins & Beißel",
  description: "Malen ohne Zahlen - Bunter Spaß für kleine Künstler.",
};

const malvorlagen = [
  "Fliesen",
  "Blumen",
  "Landschaft",
  "Piratenschiff",
  "Jahrmarkt",
  "Tiere",
  "Biene",
  "Luftballons",
  "Schmetterling",
  "Gespenst",
  "Hund",
  "Fische",
  "Vulkan",
  "Wiese",
  "Krokodil",
  "Schweinchen",
  "Blume",
  "Pferd",
  "Pilz",
  "Auto (Variante 1)",
  "Auto (Variante 2)",
  "Auto (Variante 3)",
];

export default function Malvorlagen() {
  return (
    <>
      <PageHero
        title="Malvorlagen"
        subtitle="Malen ohne Zahlen"
      />

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="max-w-3xl mb-12">
          <h2 className="text-3xl font-bold text-primary-dark mb-4">
            Bunter Spaß für kleine Künstler
          </h2>
          <p className="text-text-light text-lg leading-relaxed">
            Hier finden Sie eine Auswahl an tollen Malvorlagen für Ihre Kinder.
            Einfach herunterladen, ausdrucken und los geht der Malspaß!
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {malvorlagen.map((vorlage) => (
            <div
              key={vorlage}
              className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center justify-center text-center border-2 border-transparent"
            >
              <div className="w-16 h-16 mb-3 bg-bg rounded-full flex items-center justify-center group-hover:bg-accent/10 transition-colors">
                <svg
                  className="w-8 h-8 text-accent"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                  />
                </svg>
              </div>
              <p className="font-medium text-primary-dark text-sm">
                {vorlage}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

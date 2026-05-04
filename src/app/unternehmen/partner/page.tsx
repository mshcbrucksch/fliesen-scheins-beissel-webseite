import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Partner - Fliesen Scheins & Beißel",
  description: "Unsere Partner und Markenpartner.",
};

const partners = [
  "Blanke Co.",
  "Coem",
  "Colorker",
  "Fioranese",
  "Flaviker Pisa",
  "Pastellitiles",
  "SKP-Fliesen",
  "Sopro",
  "Steinmetz Bordüren",
  "Ceramica Vogue",
  "Zyx Space",
];

const localPartners = [
  "Bücken GmbH",
  "Gessenich",
  "Elektro Rosemeyer",
  "Tischlerei Vohn",
  "SHK Frantzen",
];

export default function Partner() {
  return (
    <>
      <PageHero title="Unsere Partner" subtitle="Starke Partner für beste Ergebnisse" />

      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-primary-dark mb-8">
          Markenpartner
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-16">
          {partners.map((partner) => (
            <div
              key={partner}
              className="bg-white rounded-xl p-6 shadow-md flex items-center justify-center text-center font-semibold text-primary-dark hover:shadow-lg hover:border-accent border-2 border-transparent transition-all"
            >
              {partner}
            </div>
          ))}
        </div>

        <h2 className="text-3xl font-bold text-primary-dark mb-8">
          Regionale Partner
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {localPartners.map((partner) => (
            <div
              key={partner}
              className="bg-white rounded-xl p-6 shadow-md flex items-center justify-center text-center font-semibold text-primary-dark hover:shadow-lg hover:border-accent border-2 border-transparent transition-all"
            >
              {partner}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

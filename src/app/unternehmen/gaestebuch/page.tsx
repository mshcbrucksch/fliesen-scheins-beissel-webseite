import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Gästebuch - Fliesen Scheins & Beißel",
  description: "Ihre Meinung ist gefragt - Gästebuch von Fliesen Scheins und Beißel.",
};

const eintraege = [
  {
    name: "KREUSam",
    datum: "24.11.2025",
    text: "Tolle Beratung, super freundliches Team und ein fantastisches Ergebnis. Wir sind begeistert!",
    sterne: 5,
  },
  {
    name: "Familie Ehrlich",
    datum: "19.10.2025",
    text: "Von der Beratung bis zur Fertigstellung alles perfekt. Vielen Dank an das gesamte Team!",
    sterne: 5,
  },
  {
    name: "Beaujean",
    datum: "20.06.2025",
    text: "Professionelle Arbeit und sehr zuvorkommend. Können wir nur weiterempfehlen.",
    sterne: 5,
  },
  {
    name: "Familie Molitor",
    datum: "12.06.2025",
    text: "Hervorragende Qualität der Arbeit. Das neue Bad ist ein Traum geworden!",
    sterne: 5,
  },
  {
    name: "Kurvers",
    datum: "13.02.2025",
    text: "Sehr kompetente Beratung und erstklassige Verlegung. Absolut empfehlenswert!",
    sterne: 5,
  },
  {
    name: "Fam. Ollisch",
    datum: "28.12.2024",
    text: "Super zufrieden mit der Arbeit. Pünktlich, sauber und professionell.",
    sterne: 5,
  },
  {
    name: "Datené",
    datum: "19.12.2024",
    text: "Ausgezeichnete Beratung in der Ausstellung. Die Fliesenwahl war genau richtig!",
    sterne: 5,
  },
  {
    name: "Fam. Hilgers",
    datum: "25.07.2024",
    text: "Wir sind begeistert von unserem neuen Badezimmer. Vielen Dank!",
    sterne: 5,
  },
  {
    name: "Recker",
    datum: "12.06.2024",
    text: "Alles bestens gelaufen. Gerne wieder!",
    sterne: 5,
  },
  {
    name: "Weber",
    datum: "27.04.2024",
    text: "Top Beratung und Top Ausführung. Sehr empfehlenswert!",
    sterne: 5,
  },
];

export default function Gaestebuch() {
  return (
    <>
      <PageHero
        title="Gästebuch"
        subtitle="Ihre Meinung ist gefragt"
      />

      <section className="max-w-4xl mx-auto px-4 py-16">
        {/* Summary */}
        <div className="bg-white rounded-xl shadow-md p-8 mb-12 text-center">
          <div className="flex justify-center gap-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className="w-8 h-8 text-accent"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <p className="text-3xl font-bold text-primary-dark">5 / 5 Sterne</p>
          <p className="text-text-light mt-1">37 Beiträge</p>
        </div>

        {/* Entries */}
        <div className="space-y-6">
          {eintraege.map((eintrag) => (
            <div
              key={eintrag.name + eintrag.datum}
              className="bg-white rounded-xl shadow-md p-6"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-bold text-primary-dark">
                    {eintrag.name}
                  </h3>
                  <p className="text-sm text-text-light">{eintrag.datum}</p>
                </div>
                <div className="flex gap-0.5">
                  {[...Array(eintrag.sterne)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-5 h-5 text-accent"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
              <p className="text-text-light">{eintrag.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

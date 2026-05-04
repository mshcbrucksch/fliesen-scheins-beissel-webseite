import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Ausstellung - Fliesen Scheins & Beißel",
  description: "Fliesen zum Anfassen - Besuchen Sie unsere Ausstellung in Aachen.",
};

const images = [
  {
    src: "/images/unternehmen/ausstellung_lg.jpg",
    alt: "Ausstellung Übersicht",
    span: "md:col-span-2",
  },
  {
    src: "/images/unternehmen/ausstellung_sm.jpg",
    alt: "Ausstellung Detail",
    span: "",
  },
  {
    src: "/images/unternehmen/ausstellung_010.jpg",
    alt: "Ausstellung Bereich 1",
    span: "",
  },
  {
    src: "/images/unternehmen/ausstellung_011.jpg",
    alt: "Ausstellung Bereich 2",
    span: "md:col-span-2",
  },
];

export default function Ausstellung() {
  return (
    <>
      <PageHero title="Fliesen zum Anfassen" />

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="max-w-3xl mb-12">
          <p className="text-text-light text-lg leading-relaxed">
            In unserer Ausstellung haben Sie die Möglichkeit, eine Vielzahl von
            Fliesen-, Naturstein- oder Mosaik-Mustern zu sehen, zu spüren und zu
            erleben. Denn wir möchten Sie nicht enttäuschen. Neben dem Aussehen
            ist auch das Fühlen ein wichtiges Kriterium, das über Gefallen und
            Nichtgefallen entscheidet - zum Beispiel bei Bodenbelägen im
            Badezimmer. Deswegen bieten wir Ihnen in unserer Ausstellung die
            Möglichkeit, Ihre Fliesen, Natursteine oder Mosaike schon vor dem
            Kauf kennenzulernen.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {images.map((img) => (
            <div
              key={img.src}
              className={`relative aspect-[4/3] rounded-xl overflow-hidden shadow-lg ${img.span}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>

        <div className="bg-gray-50 rounded-xl p-8 mb-16">
          <h3 className="text-xl font-bold text-primary-dark mb-4">
            Öffnungszeiten
          </h3>
          <p className="text-text-light text-lg leading-relaxed">
            Montags - Freitags: 08:00 Uhr - 17:00 Uhr *darüber hinaus nach
            Vereinbarung / Samstags: 09:00 Uhr - 13:00 Uhr
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-md p-8 text-center">
          <h3 className="text-2xl font-bold text-primary-dark mb-4">
            Stellen Sie uns Ihre Fragen.
          </h3>
          <p className="text-text-light text-lg leading-relaxed max-w-3xl mx-auto mb-6">
            Schöne Worte allein reichen aber nicht - wir lassen gern auch Taten
            sprechen. Informieren Sie sich über unsere Leistungen und Services
            oder nehmen Sie Kontakt mit uns auf. Schildern Sie uns kurz Ihre
            Anforderung oder Ihr Problem, und wir bieten Ihnen unsere Lösung
            dazu.
          </p>
          <Link
            href="/unternehmen/kontakt"
            className="inline-block bg-accent text-white px-6 py-3 rounded-lg font-semibold hover:bg-accent-hover transition-colors"
          >
            Kontakt aufnehmen
          </Link>
        </div>
      </section>
    </>
  );
}

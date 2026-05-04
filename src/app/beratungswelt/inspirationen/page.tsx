import Image from "next/image";
import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Inspirationen + Tools - Fliesen Scheins & Beißel",
  description: "Fliesen-Konfigurator, Bad-Planer und weitere Tools für Ihre Planung.",
};

const tools = [
  {
    title: "Fliesen-Konfigurator",
    desc: "Gestalten Sie Ihren Raum virtuell mit unserem Fliesen-Konfigurator.",
    icon: (
      <svg className="w-12 h-12 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
      </svg>
    ),
  },
  {
    title: "Balkon + Terrasse Planer",
    desc: "Planen Sie Ihren Außenbereich mit frostbeständigen Fliesen.",
    icon: (
      <svg className="w-12 h-12 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
  {
    title: "Bad-Konfigurator",
    desc: "Gestalten Sie Ihr Traumbad Schritt für Schritt mit unserem Bad-Konfigurator.",
    icon: (
      <svg className="w-12 h-12 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
  },
  {
    title: "Fliesen-Inspirationen",
    desc: "Lassen Sie sich von unserer Galerie inspirieren und finden Sie Ihren Stil.",
    icon: (
      <svg className="w-12 h-12 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: "Farben-Finder",
    desc: "Finden Sie die perfekte Farbkombination für Ihre Räume.",
    icon: (
      <svg className="w-12 h-12 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
  },
  {
    title: "Fliesen-Typberatung",
    desc: "Welcher Fliesentyp passt zu Ihnen? Finden Sie es heraus!",
    icon: (
      <svg className="w-12 h-12 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

export default function Inspirationen() {
  return (
    <>
      <PageHero
        title="Inspirationen + Tools"
        subtitle="Werkzeuge und Inspirationen für Ihre Fliesenplanung"
      />

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {tools.map((tool) => (
            <div
              key={tool.title}
              className="bg-white rounded-xl shadow-md p-8"
            >
              <div className="mb-4 group-hover:scale-110 transition-transform">
                {tool.icon}
              </div>
              <h3 className="text-xl font-bold text-primary-dark mb-2">
                {tool.title}
              </h3>
              <p className="text-text-light">{tool.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-lg">
            <Image
              src="/images/beratung/badkonfigurator.jpg"
              alt="Bad-Konfigurator"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-primary-dark mb-4">
              Bad-Konfigurator
            </h2>
            <p className="text-text-light text-lg leading-relaxed">
              Mit unserem Bad-Konfigurator können Sie Ihr Traumbad virtuell
              gestalten. Wählen Sie aus verschiedenen Fliesen, Sanitärobjekten
              und Accessoires und sehen Sie das Ergebnis direkt am Bildschirm.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

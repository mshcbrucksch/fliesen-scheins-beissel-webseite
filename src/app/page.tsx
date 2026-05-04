import Image from "next/image";
import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";

const serviceCards = [
  {
    src: "/images/unternehmen/ausstellung_lg.jpg",
    title: "Ausstellung",
    text: "In unserer Ausstellung haben Sie die Möglichkeit, eine Vielzahl von Fliesen-, Naturstein- oder Mosaik-Mustern zu sehen, zu spüren und zu erleben.",
    href: "/unternehmen/ausstellung",
  },
  {
    src: "/images/unternehmen/leistungen_800.jpg",
    title: "Leistungen",
    text: "Wir lassen Ihre Böden und Wände gut aussehen und beraten Sie, welche Fliesen sich am besten für Ihr Vorhaben eignen.",
    href: "/unternehmen/leistungen",
  },
  {
    src: "/images/unternehmen/referenz_800.jpg",
    title: "Referenzen",
    text: "Wir sind stolz auf das, was wir machen. Deswegen haben wir Ihnen eine Auswahl unserer anspruchsvollsten Arbeiten zusammengestellt - unsere Referenzen.",
    href: "/unternehmen/referenzen",
  },
  {
    src: "/images/unternehmen/concera.jpg",
    title: "Concera",
    text: "CONCERA ist ein Zusammenschluss ausgewählter Fliesen-Fachbetriebe aus Nordrhein-Westfalen, Hessen und Rheinland-Pfalz, mit hohem Qualitätsanspruch.",
    href: "/unternehmen/concera",
  },
];

const newsCards = [
  {
    src: "/images/products/terrazzo.jpg",
    title: "KERMOS: Terrazzo Nuovo",
    text: "Die Kollektion Terrazzo Nuovo fängt die rohe Schönheit der Natur ein und verleiht Räumen eine unverwechselbare Eleganz.",
  },
  {
    src: "/images/beratung/badkonfigurator.jpg",
    title: "Bad-Konfigurator",
    text: "Die schönste Möglichkeit, um sich sein zukünftiges Traumbad zusammenzustellen: Unser Badezimmer Konfigurator. Jetzt mit der Planung starten!",
  },
  {
    src: "/images/products/snow-white.jpg",
    title: "Kerateam: Snow White",
    text: "Die Serie Snow White besticht durch ihre zeitlose Eleganz und reine Ästhetik.",
  },
  {
    src: "/images/products/stein_beton.jpg",
    title: "Arvox Pro: Stein & Beton",
    text: "Arvox Pro vereint die Optik von Naturstein und Beton in einer innovativen Keramikplatte.",
  },
  {
    src: "/images/products/strata.jpg",
    title: "Agrob Buchtal: Strata",
    text: "Die Serie Strata setzt auf natürliche Steinoptik mit moderner Fliesentechnologie.",
  },
  {
    src: "/images/products/marble.jpg",
    title: "Fiandre: Marble",
    text: "Fiandre Marble bringt die edle Optik von Marmor in Ihr Zuhause.",
  },
  {
    src: "/images/products/soley.jpg",
    title: "Kerateam: Soley",
    text: "Die Serie Soley bietet warme, natürliche Farbtöne für eine behagliche Atmosphäre.",
  },
  {
    src: "/images/products/erfilt.jpg",
    title: "emco: Refit",
    text: "emco Bautechnik gewinnt German Design Award in der Kategorie Excellent Product Design – Building and Elements.",
  },
  {
    src: "/images/products/keramikplatten.jpg",
    title: "Terralis: Keramikplatten",
    text: "Die neuen Terralis Keramikplatten überzeugen durch Vielfalt und Robustheit für den Außenbereich.",
  },
];

export default function Home() {
  return (
    <>
      {/* 1. Hero Slider */}
      <HeroSlider />

      {/* Akzentlinie */}
      <div className="h-1 bg-accent" />

      {/* 2. Service-Karten (4er Grid wie Original) */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {serviceCards.map((card) => (
            <div
              key={card.title}
              className="bg-white border border-border flex flex-col"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={card.src}
                  alt={card.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <div className="p-5 flex flex-col flex-1">
                <h3 className="text-lg font-bold text-primary-dark mb-2">
                  {card.title}
                </h3>
                <p className="text-text-light text-sm mb-5 flex-1">
                  {card.text}
                </p>
                <Link
                  href={card.href}
                  className="block bg-accent text-white text-center px-5 py-2.5 text-sm font-bold uppercase tracking-wider hover:bg-accent-hover transition-colors"
                >
                  Mehr erfahren
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Kundenbewertung / Video Section */}
      <section className="bg-bg-dark py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-video bg-black rounded overflow-hidden">
              <video
                controls
                poster="/images/unternehmen/kundenfeedback.jpg"
                preload="none"
                className="w-full h-full object-cover"
              >
                <source
                  src="https://www.scheins-beissel.de/media/videos/kundenfeedback.mp4"
                  type="video/mp4"
                />
              </video>
            </div>
            <div className="text-text-on-dark">
              <h2 className="text-2xl md:text-3xl font-bold text-accent mb-2 uppercase">
                Zufriedene Kunden sind unsere beste Referenz!
              </h2>
              <p className="font-bold uppercase mb-4 text-sm tracking-wide">
                In diesem Video teilt Michael Mühren seine positiven Erfahrungen
                mit uns – authentisch, ehrlich und voller Begeisterung.
              </p>
              <p className="leading-relaxed">
                Sehen Sie selbst, warum Qualität und Vertrauen bei uns an erster
                Stelle stehen. Weitere Rückmeldungen finden Sie in unserem{" "}
                <Link
                  href="/unternehmen/gaestebuch"
                  className="text-accent hover:underline"
                >
                  Gästebuch
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Karriere Section */}
      <section className="bg-accent py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Werde Teil unseres Teams!
              </h2>
              <p className="text-lg font-semibold mb-4">
                Fliesen-, Platten- und Mosaikleger (m/w/d) und Bauhelfer
                (m/w/d) gesucht!
              </p>
              <ul className="list-disc list-inside mb-6 space-y-2">
                <li>
                  Attraktive Verdienstmöglichkeiten und umfassende
                  Aufstiegschancen
                </li>
                <li>30 Urlaubstage und Urlaubsgeld</li>
              </ul>
              <Link
                href="/unternehmen/stellenangebote"
                className="inline-block bg-white text-accent px-6 py-3 rounded-lg font-semibold hover:bg-bg transition-colors"
              >
                Mehr Informationen zum Stellenangebot
              </Link>
            </div>
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-lg bg-white">
              <Image
                src="/images/unternehmen/recruiting_video.jpg"
                alt="Karriere bei Fliesen Scheins und Beißel"
                fill
                className="object-contain"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Haupttext Section */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-primary-dark mb-6">
          Fliesen Scheins &amp; Beißel aus Aachen
        </h2>
        <div className="text-text-light leading-relaxed space-y-4 max-w-4xl">
          <p>
            Ihr Fliesenleger und Fliesenhandel für Aachen und Umgebung.
          </p>
          <p>
            Fliesen Scheins &amp; Beißel bietet Ihnen alles, was Sie für Ihr
            Fliesenprojekt brauchen. Bei Neuverlegungen, Sanierungen, Umbauten
            und Reparaturen in Haus und Wohnung sowie bei gewerblichen, sozialen
            oder öffentlich genutzten Gebäuden sind wir gefragter
            Ansprechpartner für die Verlegung von Wandfliesen, Bodenfliesen,
            Marmor und Granit. Treppen, Terrassen oder Balkone sind dabei nur
            einige unserer Fachgebiete. Das werden Ihnen unsere zufriedenen
            Kunden aus dem ganzen Raum Aachen gern bestätigen.
          </p>
          <p>
            Unsere Fliesenausstellung zeigt moderne und aktuelle Fliesen für
            drinnen und draußen in allen gängigen Größen und Formaten. Daneben
            können Sie auch Naturstein und Feinsteinzeug bei uns prüfen,
            vergleichen und kaufen. Dazu liefern Ihnen unsere sachkundigen
            Mitarbeiter gern alle wichtigen Informationen zu den einzelnen
            Materialien.
          </p>
          <p>
            Auch, wenn Sie Ihre Fliesen lieber selbst verlegen wollen, stehen
            wir Ihnen gern mit Rat und Material zur Seite. Bei uns bekommen
            Heimwerker alles, was sie zum Fliesenlegen brauchen. Besuchen Sie
            uns und lassen Sie sich von uns beraten!
          </p>
        </div>
      </section>

      {/* 6. Ausstellung Info Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-primary-dark mb-4">
                Unsere Ausstellung
              </h2>
              <p className="text-text-light mb-6 leading-relaxed">
                Wir bieten Ihnen in unserer Ausstellung die Möglichkeit, Ihre
                neuen Fliesen, Natursteine oder Mosaike schon vor dem Kauf
                kennenzulernen, denn neben dem Aussehen ist auch das Fühlen ein
                wichtiges Kriterium.
              </p>
              <Link
                href="/unternehmen/ausstellung"
                className="inline-block bg-accent text-white px-6 py-3 rounded-lg font-semibold hover:bg-accent-hover transition-colors"
              >
                Mehr davon?
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-lg">
                <Image
                  src="/images/unternehmen/ausstellung_010.jpg"
                  alt="Ausstellung Impression 1"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-lg">
                <Image
                  src="/images/unternehmen/ausstellung_011.jpg"
                  alt="Ausstellung Impression 2"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Aktuelle News Section */}
      <section className="bg-bg py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-dark mb-4 text-center">
            Aktuelle News
          </h2>
          <p className="text-text-light text-center mb-12 max-w-3xl mx-auto leading-relaxed">
            Dass wir gute Arbeit leisten, unterstreicht auch die enge
            Zusammenarbeit mit den bekanntesten Herstellern der Branche. Die
            Neuheiten, die wir Ihnen hier vorstellen, sorgen für ein optimales
            Ergebnis bei Ihrem Projekt.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {newsCards.map((card) => (
              <div
                key={card.title}
                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={card.src}
                    alt={card.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-lg font-bold text-primary-dark mb-2">
                    {card.title}
                  </h3>
                  <p className="text-text-light text-sm mb-4 flex-1">
                    {card.text}
                  </p>
                  <span className="inline-block bg-accent text-white px-5 py-2 rounded-lg font-semibold text-sm hover:bg-accent-hover transition-colors text-center cursor-pointer">
                    Mehr erfahren
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Über-uns Section */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-lg">
            <Image
              src="/images/unternehmen/ueberuns_800.jpg"
              alt="Über uns"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-primary-dark mb-4">
              Über uns
            </h2>
            <p className="text-text-light mb-6 leading-relaxed">
              Erfahren Sie hier, was unseren Betrieb auszeichnet und wie wir zu
              dem wurden, was wir heute sind. Lernen Sie uns kennen!
            </p>
            <Link
              href="/unternehmen/ueber-uns"
              className="inline-block bg-accent text-white px-6 py-3 rounded-lg font-semibold hover:bg-accent-hover transition-colors"
            >
              Mehr erfahren
            </Link>
          </div>
        </div>
      </section>

      {/* 9. Mitglied Section */}
      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col items-center justify-center gap-4">
          <p className="text-text-light font-semibold">Mitglied bei:</p>
          <Image
            src="/images/unternehmen/aixcellent_logo.png"
            alt="Aixcellent"
            width={200}
            height={80}
            className="h-16 w-auto"
          />
        </div>
      </section>

      {/* 10. Bewertungs-CTA Section */}
      <section className="bg-bg-dark py-16">
        <div className="max-w-7xl mx-auto px-4 text-center text-text-on-dark">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ihre Meinung ist uns wichtig!
          </h2>
          <p className="mb-8 leading-relaxed max-w-2xl mx-auto">
            Ihre Meinungen und Bewertungen helfen uns, unsere Leistungen
            ständig zu verbessern. Wir freuen uns auf Ihre Einträge!
          </p>
          <Link
            href="/unternehmen/gaestebuch"
            className="inline-block bg-accent text-white px-8 py-3 rounded-lg font-semibold text-lg hover:bg-accent-hover transition-colors"
          >
            Jetzt bewerten.
          </Link>
        </div>
      </section>
    </>
  );
}

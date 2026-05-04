import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Referenzen - Fliesen Scheins & Beißel",
  description: "Hier zeigen wir uns von unserer besten Seite.",
};

export default function Referenzen() {
  return (
    <>
      <PageHero
        title="Referenzen"
        subtitle="Hier zeigen wir uns von unserer besten Seite."
      />

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-lg">
            <Image
              src="/images/unternehmen/referenz_800.jpg"
              alt="Referenzen"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-text-light text-lg leading-relaxed mb-4">
              Unsere Aufträge erledigen wir gewissenhaft und leidenschaftlich,
              von der ersten bis zur letzten Fliese. Denn wir wollen, dass Sie
              restlos zufrieden sind - ohne wenn und aber.
            </p>
            <p className="text-text-light text-lg leading-relaxed">
              Bei allen Objekten ist uns wichtig, eine detaillierte Planung zu
              erstellen, mit dem Ziel, hochwertige Qualität mit optimalem
              Preis-Leistungs-Verhältnis zu verbinden. Dabei legen wir höchsten
              Wert auf bedarfsgerechte Planung, einwandfreie Qualität aller
              Arbeiten und Materialien, Kostensicherheit und Kompetenz!
            </p>
          </div>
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

import PageHero from "@/components/PageHero";
import Link from "next/link";

export const metadata = {
  title: "Bad schlüsselfertig - Fliesen Scheins & Beißel",
  description: "Ihr Bad schlüsselfertig aus einer Hand — von der Planung bis zur Fertigstellung.",
};

export default function BadSchluesselfertg() {
  return (
    <>
      <PageHero title="Bad schlüsselfertig" subtitle="Ihr Traumbad aus einer Hand — von der Planung bis zur Fertigstellung" />
      <section className="max-w-3xl mx-auto px-4 py-16">
        <div className="bg-white rounded-xl shadow-md p-8 space-y-6">
          <p className="text-text-light leading-relaxed">
            Wir bieten Ihnen den kompletten Badumbau aus einer Hand. Von der ersten Beratung über die 3D-Planung bis zur termingerechten Fertigstellung koordinieren wir alle Gewerke und sorgen für ein reibungsloses Projekt.
          </p>
          <p className="text-text-light leading-relaxed">
            Unser Leistungsspektrum umfasst Demontage, Sanitärinstallation, Estricharbeiten, Trockenbau, Fliesenverlegung und die Montage aller Sanitärobjekte. So erhalten Sie Ihr neues Badezimmer ohne den Stress, verschiedene Handwerker koordinieren zu müssen.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <Link href="/unternehmen/kontakt" className="bg-accent text-white px-6 py-3 rounded-lg font-semibold hover:bg-accent-hover transition-colors">
              Kontaktieren Sie uns
            </Link>
            <Link href="/beratungswelt" className="text-accent font-semibold hover:underline flex items-center">
              Zurück zur Beratungswelt
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

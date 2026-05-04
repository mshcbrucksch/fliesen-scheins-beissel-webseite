import Image from "next/image";
import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Produkte - Fliesen Scheins & Beißel",
  description: "Entdecken Sie unsere vielfältige Auswahl an hochwertigen Fliesen.",
};

const products = [
  { src: "/images/products/strata.jpg", name: "Strata", desc: "Elegante Schichtoptik für moderne Räume" },
  { src: "/images/products/snow-white.jpg", name: "Snow White", desc: "Zeitloses Weiß für helle, freundliche Räume" },
  { src: "/images/products/terrazzo.jpg", name: "Terrazzo", desc: "Klassischer Terrazzo-Look mit modernem Charme" },
  { src: "/images/products/marble.jpg", name: "Marble", desc: "Edle Marmoroptik für luxuriöse Ambiente" },
  { src: "/images/products/soley.jpg", name: "Soley", desc: "Warme Erdtöne für gemütliche Atmosphäre" },
  { src: "/images/products/erfilt.jpg", name: "Erfilt", desc: "Natürliche Steinoptik für authentisches Design" },
  { src: "/images/products/stein_beton.jpg", name: "Stein & Beton", desc: "Industrieller Charme für urbane Räume" },
  { src: "/images/products/keramikplatten.jpg", name: "Keramikplatten", desc: "Vielseitige Keramikplatten für jeden Einsatz" },
];

export default function Produkte() {
  return (
    <>
      <PageHero
        title="Unsere Produkte"
        subtitle="Entdecken Sie unsere vielfältige Auswahl an hochwertigen Fliesen"
      />

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.name}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow group"
            >
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={product.src}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-primary-dark mb-1">
                  {product.name}
                </h3>
                <p className="text-text-light text-sm">{product.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

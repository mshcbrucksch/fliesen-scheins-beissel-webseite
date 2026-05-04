"use client";

import Image from "next/image";
import { useState, useEffect, useCallback } from "react";

const slides = [
  {
    title: "UNSERE STELLENANGEBOTE",
    subtitle: "Wir suchen Verstärkung für unser Team! Bewerben Sie sich jetzt.",
  },
  {
    title: "DIE FLIESE",
    subtitle:
      "Die Vielfalt bei Materialien und Eigenschaften bei Fliesen sind enorm.",
  },
  {
    title: "FLIESENFORMATE",
    subtitle:
      "Die Formate von Fliesen sind nicht genormt, daher ist das Angebot möglichen Größen breit gefächert.",
  },
  {
    title: "DESIGN- & SPEZIALFLIESEN",
    subtitle:
      "Gestaltungsvielfalt durch Strukturfliesen, Fliesen in Metalloptik oder Fliesen, die aussehen wie Holz.",
  },
  {
    title: "BARRIEREFREI",
    subtitle:
      "Gestalten Sie Ihr Zuhause so, dass Sie auch im Alter lange selbständig wohnen können.",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
      <Image
        src="/images/heroimage.jpg"
        alt="Fliesen Scheins und Beißel"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-black/40" />

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
        <h1
          key={current}
          className="text-4xl md:text-6xl font-bold text-white mb-4 animate-fade-in-up"
        >
          {slides[current].title}
        </h1>
        <p
          key={`sub-${current}`}
          className="text-lg md:text-xl text-white/90 max-w-2xl animate-fade-in-up"
          style={{ animationDelay: "0.15s", animationFillMode: "both" }}
        >
          {slides[current].subtitle}
        </p>
      </div>

      {/* Dot Navigation */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Slide ${i + 1}`}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              i === current
                ? "bg-white scale-125"
                : "bg-white/50 hover:bg-white/75"
            }`}
          />
        ))}
      </div>
    </section>
  );
}

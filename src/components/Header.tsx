"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

const unternehmenLinks = [
  { href: "/unternehmen/ueber-uns", label: "Über uns" },
  { href: "/unternehmen/leistungen", label: "Leistungen" },
  { href: "/unternehmen/ausstellung", label: "Ausstellung" },
  { href: "/unternehmen/referenzen", label: "Referenzen" },
  { href: "/unternehmen/stellenangebote", label: "Stellenangebote" },
  { href: "/unternehmen/partner", label: "Partner" },
  { href: "/beratungswelt/inspirationen", label: "3D-Badplaner" },
  { href: "/unternehmen/concera", label: "Concera" },
  { href: "/unternehmen/kontakt", label: "Kontakt" },
  { href: "/unternehmen/terminanfrage", label: "Terminanfrage" },
  { href: "/unternehmen/stammkundeninfo", label: "Stammkundeninfo" },
  { href: "/unternehmen/gaestebuch", label: "Gästebuch" },
  { href: "/unternehmen/malvorlagen", label: "Malvorlagen" },
];

const beratungsweltLinks = [
  { href: "/unternehmen/kontakt", label: "Fliesenleger-Kontakt" },
  { href: "/beratungswelt/inspirationen", label: "Inspirationen + Tools" },
  { href: "/beratungswelt/vorteile", label: "Fliesen Vorteile" },
  { href: "/beratungswelt/moderne-fliesen", label: "Moderne Fliesen" },
  { href: "/beratungswelt/die-fliese", label: "Die Fliese" },
  { href: "/beratungswelt/rutschhemmung", label: "Rutschhemmung" },
  { href: "/beratungswelt/fliesenarten", label: "Fliesenarten" },
  { href: "/beratungswelt/marmor-granit", label: "Marmor & Granit" },
  { href: "/beratungswelt/designfliesen", label: "Designfliesen" },
  { href: "/beratungswelt/bad", label: "Fliesen Bad" },
  { href: "/beratungswelt/wohnraeume", label: "Wohnräume" },
  { href: "/beratungswelt/kuechenfliesen", label: "Küchenfliesen" },
  { href: "/beratungswelt/eingangsbereich", label: "Eingangsbereich" },
  { href: "/beratungswelt/terrasse", label: "Terrasse" },
  { href: "/beratungswelt/gewerblich", label: "Gewerblich" },
  { href: "/beratungswelt/krankenhaus", label: "Krankenhaus" },
  { href: "/beratungswelt/barrierefrei", label: "Barrierefrei" },
  { href: "/beratungswelt/verlegen", label: "Verlegen" },
  { href: "/beratungswelt/bad-schluesselfertig", label: "Bad schlüsselfertig" },
  { href: "/beratungswelt/vob", label: "VOB" },
  { href: "/beratungswelt/foerdermittel", label: "Fördermittel" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Topbar */}
      <div className="bg-bg-dark text-text-on-dark">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between text-sm">
          <a
            href="tel:0241526203"
            className="flex items-center gap-2 hover:text-accent transition-colors"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
              />
            </svg>
            Tel: 0241 526203
          </a>
          <div className="flex items-center gap-4">
            <a
              href="https://www.facebook.com/fliesenscheinsundbeissel/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <Image
                src="/images/social/facebook.svg"
                alt="Facebook"
                width={20}
                height={20}
                className="invert opacity-80 hover:opacity-100 transition-opacity"
              />
            </a>
            <a
              href="https://www.instagram.com/fliesen_scheins.beissel/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <Image
                src="/images/social/instagram.png"
                alt="Instagram"
                width={20}
                height={20}
                className="invert opacity-80 hover:opacity-100 transition-opacity"
              />
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <nav className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="shrink-0">
          <Image
            src="/logo.png"
            alt="Fliesen Scheins & Beißel"
            width={250}
            height={52}
            priority
            className="h-10 w-auto md:h-13"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {/* Unternehmen Dropdown */}
          <div className="relative group">
            <button className="text-text font-medium hover:text-accent transition-colors py-2 flex items-center gap-1">
              Unternehmen
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
            <div className="absolute left-0 top-full hidden group-hover:block bg-white shadow-lg rounded-lg py-2 min-w-[220px] border border-border">
              {unternehmenLinks.map((link) => (
                <Link
                  key={link.href + link.label}
                  href={link.href}
                  className="block px-4 py-2 text-sm text-text hover:bg-bg hover:text-accent transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Beratungswelt Dropdown */}
          <div className="relative group">
            <button className="text-text font-medium hover:text-accent transition-colors py-2 flex items-center gap-1">
              Beratungswelt
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
            <div className="absolute left-0 top-full hidden group-hover:block bg-white shadow-lg rounded-lg py-2 min-w-[220px] max-h-[70vh] overflow-y-auto border border-border">
              {beratungsweltLinks.map((link) => (
                <Link
                  key={link.href + link.label}
                  href={link.href}
                  className="block px-4 py-2 text-sm text-text hover:bg-bg hover:text-accent transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Produkte */}
          <Link
            href="/produkte"
            className="text-text font-medium hover:text-accent transition-colors"
          >
            Produkte
          </Link>

          {/* Kontakt CTA */}
          <Link
            href="/unternehmen/kontakt"
            className="bg-accent text-white px-5 py-2 rounded-lg font-medium hover:bg-accent-hover transition-colors"
          >
            Kontakt
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="lg:hidden p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Menü schließen" : "Menü öffnen"}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {mobileOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-border max-h-[70vh] overflow-y-auto">
          <div className="px-4 py-2">
            <button
              onClick={() =>
                setMobileSubmenu(
                  mobileSubmenu === "unternehmen" ? null : "unternehmen"
                )
              }
              className="w-full text-left py-3 font-medium flex items-center justify-between border-b border-border"
            >
              Unternehmen
              <svg
                className={`w-4 h-4 transition-transform ${mobileSubmenu === "unternehmen" ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
            {mobileSubmenu === "unternehmen" && (
              <div className="pl-4">
                {unternehmenLinks.map((link) => (
                  <Link
                    key={link.href + link.label}
                    href={link.href}
                    className="block py-2 text-sm text-text-light hover:text-accent"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            )}

            <button
              onClick={() =>
                setMobileSubmenu(
                  mobileSubmenu === "beratungswelt" ? null : "beratungswelt"
                )
              }
              className="w-full text-left py-3 font-medium flex items-center justify-between border-b border-border"
            >
              Beratungswelt
              <svg
                className={`w-4 h-4 transition-transform ${mobileSubmenu === "beratungswelt" ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
            {mobileSubmenu === "beratungswelt" && (
              <div className="pl-4">
                {beratungsweltLinks.map((link) => (
                  <Link
                    key={link.href + link.label}
                    href={link.href}
                    className="block py-2 text-sm text-text-light hover:text-accent"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            )}

            <Link
              href="/produkte"
              className="block py-3 font-medium border-b border-border"
              onClick={() => setMobileOpen(false)}
            >
              Produkte
            </Link>
            <Link
              href="/unternehmen/kontakt"
              className="block py-3 font-medium text-accent"
              onClick={() => setMobileOpen(false)}
            >
              Kontakt
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

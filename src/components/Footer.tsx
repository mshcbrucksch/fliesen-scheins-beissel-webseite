import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-bg-dark text-text-on-dark">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Firmendaten */}
          <div>
            <Image
              src="/logo.png"
              alt="Fliesen Scheins & Beißel"
              width={200}
              height={42}
              className="brightness-0 invert mb-4 h-8 w-auto"
            />
            <address className="not-italic text-sm text-text-on-dark/80 space-y-1">
              <p>Fliesen Scheins und Beißel</p>
              <p>GmbH &amp; Co. KG</p>
              <p>Sigsfeldstraße 17</p>
              <p>52078 Aachen</p>
              <p className="mt-3">
                <a href="tel:0241526203" className="hover:text-accent transition-colors">
                  Tel: 0241 526203
                </a>
              </p>
              <p>
                <a href="mailto:info@scheins-beissel.de" className="hover:text-accent transition-colors">
                  info@scheins-beissel.de
                </a>
              </p>
            </address>
          </div>

          {/* Öffnungszeiten */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Öffnungszeiten</h3>
            <div className="text-sm text-text-on-dark/80 space-y-1">
              <p>Mo - Fr: 8:00 - 17:00 Uhr</p>
              <p>Sa: 9:00 - 13:00 Uhr</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <nav className="flex flex-col gap-2 text-sm text-text-on-dark/80">
              <Link href="/unternehmen/ueber-uns" className="hover:text-accent transition-colors">
                Über uns
              </Link>
              <Link href="/unternehmen/leistungen" className="hover:text-accent transition-colors">
                Leistungen
              </Link>
              <Link href="/unternehmen/ausstellung" className="hover:text-accent transition-colors">
                Ausstellung
              </Link>
              <Link href="/produkte" className="hover:text-accent transition-colors">
                Produkte
              </Link>
              <Link href="/unternehmen/kontakt" className="hover:text-accent transition-colors">
                Kontakt
              </Link>
              <Link href="/unternehmen/stellenangebote" className="hover:text-accent transition-colors">
                Stellenangebote
              </Link>
            </nav>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Folgen Sie uns</h3>
            <div className="flex items-center gap-4">
              <a
                href="https://www.facebook.com/fliesenscheinsundbeissel/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-accent transition-colors"
              >
                <Image
                  src="/images/social/facebook.svg"
                  alt="Facebook"
                  width={20}
                  height={20}
                  className="invert"
                />
              </a>
              <a
                href="https://www.instagram.com/fliesen_scheins.beissel/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-accent transition-colors"
              >
                <Image
                  src="/images/social/instagram.png"
                  alt="Instagram"
                  width={20}
                  height={20}
                  className="invert"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-text-on-dark/60">
          <p>&copy; {new Date().getFullYear()} Fliesen Scheins und Beißel GmbH &amp; Co. KG. Alle Rechte vorbehalten.</p>
          <div className="flex items-center gap-6">
            <Link href="/impressum" className="hover:text-accent transition-colors">
              Impressum
            </Link>
            <Link href="/datenschutz" className="hover:text-accent transition-colors">
              Datenschutz
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Impressum - Fliesen Scheins & Beißel",
  description: "Impressum von Fliesen Scheins und Beißel GmbH & Co. KG.",
};

export default function Impressum() {
  return (
    <>
      <PageHero title="Impressum" />

      <section className="max-w-3xl mx-auto px-4 py-16">
        <div className="bg-white rounded-xl shadow-md p-8 space-y-8">
          <div>
            <h2 className="text-2xl font-bold text-primary-dark mb-4">
              Angaben gemäß &sect; 5 TMG
            </h2>
            <address className="not-italic text-text-light space-y-1">
              <p className="font-semibold text-primary-dark text-lg">
                Fliesen Scheins und Beißel GmbH &amp; Co. KG
              </p>
              <p>Sigsfeldstr. 17</p>
              <p>52078 Aachen</p>
            </address>
          </div>

          <div>
            <h3 className="text-xl font-bold text-primary-dark mb-3">
              Handelsregister
            </h3>
            <div className="text-text-light space-y-1">
              <p>Registergericht: Amtsgericht Aachen</p>
              <p>Persönlich haftende Gesellschaft: Fliesen Scheins und Beißel GmbH, HRB 3788</p>
              <p>Fliesen Scheins und Beißel GmbH &amp; Co. KG, HRA 3645</p>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold text-primary-dark mb-3">
              Geschäftsführer
            </h3>
            <p className="text-text-light">Rita Scheins &amp; Markus Beißel</p>
          </div>

          <div>
            <h3 className="text-xl font-bold text-primary-dark mb-3">
              Kontakt
            </h3>
            <div className="text-text-light space-y-1">
              <p>
                Telefon:{" "}
                <a href="tel:0241526203" className="hover:text-accent transition-colors">
                  0241 526203
                </a>
              </p>
              <p>Fax: 0241 524742</p>
              <p>
                E-Mail:{" "}
                <a href="mailto:info@scheins-beissel.de" className="hover:text-accent transition-colors">
                  info@scheins-beissel.de
                </a>
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold text-primary-dark mb-3">
              Umsatzsteuer-ID
            </h3>
            <p className="text-text-light">
              Umsatzsteuer-Identifikationsnummer gemäß &sect;27a
              Umsatzsteuergesetz: DE123598372
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold text-primary-dark mb-3">
              Inhaltlich verantwortlich
            </h3>
            <p className="text-text-light">
              ieQ-systems Building GmbH &amp; Co. KG
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold text-primary-dark mb-3">
              Streitschlichtung
            </h3>
            <p className="text-text-light leading-relaxed">
              Die Europäische Kommission stellt eine Plattform zur
              Online-Streitbeilegung (OS) bereit:{" "}
              <a
                href="https://ec.europa.eu/consumers/odr"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:text-accent-hover transition-colors"
              >
                https://ec.europa.eu/consumers/odr
              </a>
              . Wir sind nicht bereit oder verpflichtet, an
              Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle
              teilzunehmen.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

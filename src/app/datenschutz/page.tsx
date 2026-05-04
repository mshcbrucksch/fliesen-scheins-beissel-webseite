import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Datenschutz - Fliesen Scheins & Beißel",
  description: "Datenschutzerklärung von Fliesen Scheins und Beißel GmbH & Co. KG.",
};

export default function Datenschutz() {
  return (
    <>
      <PageHero title="Datenschutzerklärung" />

      <section className="max-w-3xl mx-auto px-4 py-16">
        <div className="bg-white rounded-xl shadow-md p-8 space-y-8 text-text-light leading-relaxed">
          <div>
            <h2 className="text-2xl font-bold text-primary-dark mb-4">
              1. Datenschutz auf einen Blick
            </h2>
            <h3 className="text-lg font-semibold text-primary-dark mb-2">
              Allgemeine Hinweise
            </h3>
            <p>
              Die folgenden Hinweise geben einen einfachen Überblick darüber,
              was mit Ihren personenbezogenen Daten passiert, wenn Sie diese
              Website besuchen. Personenbezogene Daten sind alle Daten, mit
              denen Sie persönlich identifiziert werden können.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-primary-dark mb-4">
              2. Verantwortliche Stelle
            </h2>
            <p className="mb-2">
              Verantwortliche Stelle für die Datenverarbeitung auf dieser
              Website ist:
            </p>
            <address className="not-italic mb-4">
              <p className="font-semibold text-primary-dark">
                Fliesen Scheins und Beißel GmbH &amp; Co. KG
              </p>
              <p>Sigsfeldstr. 17</p>
              <p>52078 Aachen</p>
              <p className="mt-2">Telefon: 0241 526203</p>
              <p>E-Mail: info@scheins-beissel.de</p>
            </address>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-primary-dark mb-4">
              3. Datenerfassung auf dieser Website
            </h2>
            <h3 className="text-lg font-semibold text-primary-dark mb-2">
              Cookies
            </h3>
            <p className="mb-4">
              Unsere Internetseiten verwenden teilweise so genannte Cookies.
              Cookies richten auf Ihrem Rechner keinen Schaden an und enthalten
              keine Viren. Cookies dienen dazu, unser Angebot
              nutzerfreundlicher, effektiver und sicherer zu machen.
            </p>
            <h3 className="text-lg font-semibold text-primary-dark mb-2">
              Server-Log-Dateien
            </h3>
            <p className="mb-4">
              Der Provider der Seiten erhebt und speichert automatisch
              Informationen in so genannten Server-Log-Dateien, die Ihr Browser
              automatisch an uns übermittelt. Dies sind: Browsertyp und
              Browserversion, verwendetes Betriebssystem, Referrer URL,
              Hostname des zugreifenden Rechners, Uhrzeit der Serveranfrage und
              IP-Adresse.
            </p>
            <h3 className="text-lg font-semibold text-primary-dark mb-2">
              Kontaktformular
            </h3>
            <p>
              Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden
              Ihre Angaben aus dem Anfrageformular inklusive der von Ihnen dort
              angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für
              den Fall von Anschlussfragen bei uns gespeichert. Diese Daten
              geben wir nicht ohne Ihre Einwilligung weiter.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-primary-dark mb-4">
              4. Ihre Rechte
            </h2>
            <p className="mb-4">
              Sie haben jederzeit das Recht, unentgeltlich Auskunft über
              Herkunft, Empfänger und Zweck Ihrer gespeicherten
              personenbezogenen Daten zu erhalten. Sie haben außerdem ein Recht,
              die Berichtigung oder Löschung dieser Daten zu verlangen.
            </p>
            <p>
              Wenn Sie eine Einwilligung zur Datenverarbeitung erteilt haben,
              können Sie diese Einwilligung jederzeit für die Zukunft
              widerrufen. Außerdem haben Sie das Recht, unter bestimmten
              Umständen die Einschränkung der Verarbeitung Ihrer
              personenbezogenen Daten zu verlangen.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-primary-dark mb-4">
              5. Google Maps
            </h2>
            <p className="mb-4">
              Diese Website nutzt den Kartendienst Google Maps der Firma Google
              LLC, 1600 Amphitheatre Parkway, Mountain View, CA 94043, USA
              (&quot;Google&quot;). Die Karte wird erst nach Ihrer ausdrücklichen
              Einwilligung geladen (2-Klick-Lösung). Beim Laden der Karte wird
              Ihre IP-Adresse an Server von Google übertragen und dort
              gespeichert. Google kann Cookies setzen oder vorhandene Cookies
              auslesen. Die Nutzung von Google Maps erfolgt auf Grundlage von
              Art. 6 Abs. 1 lit. a DSGVO (Einwilligung). Sie können Ihre
              Einwilligung jederzeit widerrufen, indem Sie die Seite ohne
              Aktivierung der Karte besuchen.
            </p>
            <p>
              Weitere Informationen zum Umgang mit Nutzerdaten finden Sie in der
              Datenschutzerklärung von Google:{" "}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                https://policies.google.com/privacy
              </a>
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-primary-dark mb-4">
              6. Analyse-Tools und Werbung
            </h2>
            <p>
              Diese Website nutzt derzeit keine Analyse-Tools oder
              Werbenetzwerke. Sollte sich dies ändern, werden wir diese
              Datenschutzerklärung entsprechend aktualisieren.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-primary-dark mb-4">
              7. Beschwerderecht bei der Aufsichtsbehörde
            </h2>
            <p>
              Sie haben das Recht, sich bei einer Datenschutz-Aufsichtsbehörde
              über die Verarbeitung Ihrer personenbezogenen Daten durch uns zu
              beschweren. Zuständige Aufsichtsbehörde ist die Landesbeauftragte
              für Datenschutz und Informationsfreiheit Nordrhein-Westfalen.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-primary-dark mb-4">
              8. SSL- bzw. TLS-Verschlüsselung
            </h2>
            <p>
              Diese Seite nutzt aus Sicherheitsgründen und zum Schutz der
              Übertragung vertraulicher Inhalte, wie zum Beispiel Anfragen, die
              Sie an uns als Seitenbetreiber senden, eine SSL- bzw.
              TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie
              daran, dass die Adresszeile des Browsers von &quot;http://&quot; auf
              &quot;https://&quot; wechselt und an dem Schloss-Symbol in Ihrer
              Browserzeile.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

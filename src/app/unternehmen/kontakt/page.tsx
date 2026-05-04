"use client";

import { useState } from "react";
import PageHero from "@/components/PageHero";

export default function Kontakt() {
  const [formData, setFormData] = useState({
    anrede: "",
    name: "",
    strasse: "",
    plz: "",
    ort: "",
    telefon: "",
    email: "",
    nachricht: "",
    datenschutz: false,
  });
  const [mapsConsent, setMapsConsent] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.datenschutz) return;
    setSubmitStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setSubmitStatus("sent");
        setFormData({ anrede: "", name: "", strasse: "", plz: "", ort: "", telefon: "", email: "", nachricht: "", datenschutz: false });
      } else {
        setSubmitStatus("error");
      }
    } catch {
      setSubmitStatus("error");
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <>
      <PageHero
        title="Kontakt"
        subtitle="Sie können uns auf vielfältige Art und Weise persönlich erreichen"
      />

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white rounded-xl shadow-md p-8">
            <h2 className="text-2xl font-bold text-primary-dark mb-6">
              Schreiben Sie uns
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="anrede"
                  className="block text-sm font-medium text-text mb-1"
                >
                  Anrede
                </label>
                <select
                  id="anrede"
                  name="anrede"
                  value={formData.anrede}
                  onChange={handleChange}
                  className="w-full border border-border rounded-lg px-4 py-2.5 text-text focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  <option value="">Bitte wählen</option>
                  <option value="Herr">Herr</option>
                  <option value="Frau">Frau</option>
                  <option value="Divers">Divers</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-text mb-1"
                >
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full border border-border rounded-lg px-4 py-2.5 text-text focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              <div>
                <label
                  htmlFor="strasse"
                  className="block text-sm font-medium text-text mb-1"
                >
                  Straße
                </label>
                <input
                  type="text"
                  id="strasse"
                  name="strasse"
                  value={formData.strasse}
                  onChange={handleChange}
                  className="w-full border border-border rounded-lg px-4 py-2.5 text-text focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="plz"
                    className="block text-sm font-medium text-text mb-1"
                  >
                    PLZ
                  </label>
                  <input
                    type="text"
                    id="plz"
                    name="plz"
                    value={formData.plz}
                    onChange={handleChange}
                    className="w-full border border-border rounded-lg px-4 py-2.5 text-text focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
                <div className="col-span-2">
                  <label
                    htmlFor="ort"
                    className="block text-sm font-medium text-text mb-1"
                  >
                    Ort
                  </label>
                  <input
                    type="text"
                    id="ort"
                    name="ort"
                    value={formData.ort}
                    onChange={handleChange}
                    className="w-full border border-border rounded-lg px-4 py-2.5 text-text focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="telefon"
                  className="block text-sm font-medium text-text mb-1"
                >
                  Telefon
                </label>
                <input
                  type="tel"
                  id="telefon"
                  name="telefon"
                  value={formData.telefon}
                  onChange={handleChange}
                  className="w-full border border-border rounded-lg px-4 py-2.5 text-text focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-text mb-1"
                >
                  E-Mail *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full border border-border rounded-lg px-4 py-2.5 text-text focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              <div>
                <label
                  htmlFor="nachricht"
                  className="block text-sm font-medium text-text mb-1"
                >
                  Nachricht *
                </label>
                <textarea
                  id="nachricht"
                  name="nachricht"
                  required
                  rows={5}
                  value={formData.nachricht}
                  onChange={handleChange}
                  className="w-full border border-border rounded-lg px-4 py-2.5 text-text focus:outline-none focus:ring-2 focus:ring-accent resize-y"
                />
              </div>

              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="datenschutz"
                  name="datenschutz"
                  required
                  checked={formData.datenschutz}
                  onChange={(e) => setFormData({ ...formData, datenschutz: e.target.checked })}
                  className="mt-1 accent-accent"
                />
                <label htmlFor="datenschutz" className="text-sm text-text-light">
                  Ich habe die{" "}
                  <a href="/datenschutz" className="text-accent hover:underline" target="_blank">
                    Datenschutzerklärung
                  </a>{" "}
                  gelesen und stimme der Verarbeitung meiner Daten zu. *
                </label>
              </div>

              {submitStatus === "sent" && (
                <p className="text-green-600 font-medium">Vielen Dank für Ihre Nachricht! Wir melden uns bei Ihnen.</p>
              )}
              {submitStatus === "error" && (
                <p className="text-red-600 font-medium">Es gab einen Fehler. Bitte versuchen Sie es erneut oder kontaktieren Sie uns telefonisch.</p>
              )}

              <button
                type="submit"
                disabled={submitStatus === "sending"}
                className="w-full bg-accent text-white py-3 rounded-lg font-semibold hover:bg-accent-hover transition-colors disabled:opacity-50"
              >
                {submitStatus === "sending" ? "Wird gesendet..." : "Nachricht senden"}
              </button>
            </form>
          </div>

          {/* Contact Info & Map */}
          <div className="space-y-8">
            <div className="bg-white rounded-xl shadow-md p-8">
              <h2 className="text-2xl font-bold text-primary-dark mb-6">
                Kontaktdaten
              </h2>
              <address className="not-italic text-text-light space-y-3">
                <p className="font-semibold text-primary-dark text-lg">
                  Fliesen Scheins und Beißel GmbH &amp; Co. KG
                </p>
                <p>Sigsfeldstraße 17</p>
                <p>52078 Aachen</p>
                <div className="pt-4 space-y-2">
                  <p>
                    <span className="font-medium text-primary-dark">Tel:</span>{" "}
                    <a
                      href="tel:0241526203"
                      className="hover:text-accent transition-colors"
                    >
                      0241 526203
                    </a>
                  </p>
                  <p>
                    <span className="font-medium text-primary-dark">Fax:</span>{" "}
                    0241 524742
                  </p>
                  <p>
                    <span className="font-medium text-primary-dark">
                      E-Mail:
                    </span>{" "}
                    <a
                      href="mailto:info@scheins-beissel.de"
                      className="hover:text-accent transition-colors"
                    >
                      info@scheins-beissel.de
                    </a>
                  </p>
                </div>
              </address>
            </div>

            <div className="bg-white rounded-xl shadow-md p-8">
              <h2 className="text-2xl font-bold text-primary-dark mb-4">
                Öffnungszeiten
              </h2>
              <div className="space-y-2 text-text-light">
                <div className="flex justify-between">
                  <span>Mo - Fr</span>
                  <span className="font-medium text-primary-dark">
                    8:00 - 17:00 Uhr
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Sa</span>
                  <span className="font-medium text-primary-dark">
                    9:00 - 13:00 Uhr
                  </span>
                </div>
              </div>
            </div>

            {/* Google Maps - 2-Klick-Lösung (DSGVO) */}
            <div className="rounded-xl overflow-hidden shadow-md aspect-video">
              {mapsConsent ? (
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2522.5!2d6.1636!3d50.7784!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c0997b4fae1b4d%3A0x4c5e4b0e8e4f8e0a!2sSigsfeldstra%C3%9Fe%2017%2C%2052078%20Aachen!5e0!3m2!1sde!2sde!4v1"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Standort Fliesen Scheins und Beißel"
                />
              ) : (
                <div className="w-full h-full bg-gray-200 flex flex-col items-center justify-center p-6 text-center">
                  <svg className="w-12 h-12 text-text-light mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <p className="text-text-light text-sm mb-4">
                    Beim Laden der Karte werden Daten an Google übermittelt.
                    Weitere Informationen finden Sie in unserer{" "}
                    <a href="/datenschutz" className="text-accent hover:underline">Datenschutzerklärung</a>.
                  </p>
                  <button
                    onClick={() => setMapsConsent(true)}
                    className="bg-accent text-white px-6 py-2 rounded-lg font-medium hover:bg-accent-hover transition-colors"
                  >
                    Google Maps laden
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

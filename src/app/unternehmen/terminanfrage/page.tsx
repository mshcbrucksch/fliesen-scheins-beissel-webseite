"use client";

import { useState } from "react";
import PageHero from "@/components/PageHero";

export default function Terminanfrage() {
  const [formData, setFormData] = useState({
    datum: "",
    uhrzeit: "",
    name: "",
    strasse: "",
    plz: "",
    ort: "",
    telefon: "",
    email: "",
    beratungsart: "",
    nachricht: "",
    datenschutz: false,
  });
  const [submitStatus, setSubmitStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.datenschutz) return;
    setSubmitStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, type: "terminanfrage" }),
      });
      if (res.ok) {
        setSubmitStatus("sent");
        setFormData({ datum: "", uhrzeit: "", name: "", strasse: "", plz: "", ort: "", telefon: "", email: "", beratungsart: "", nachricht: "", datenschutz: false });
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
        title="Terminanfrage"
        subtitle="Ganz leicht zum Wunschtermin"
      />

      <section className="max-w-3xl mx-auto px-4 py-16">
        <div className="bg-white rounded-xl shadow-md p-8">
          <h2 className="text-2xl font-bold text-primary-dark mb-6">
            Termin vereinbaren
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="datum"
                  className="block text-sm font-medium text-text mb-1"
                >
                  Wunschdatum *
                </label>
                <input
                  type="date"
                  id="datum"
                  name="datum"
                  required
                  value={formData.datum}
                  onChange={handleChange}
                  className="w-full border border-border rounded-lg px-4 py-2.5 text-text focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
              <div>
                <label
                  htmlFor="uhrzeit"
                  className="block text-sm font-medium text-text mb-1"
                >
                  Uhrzeit *
                </label>
                <input
                  type="time"
                  id="uhrzeit"
                  name="uhrzeit"
                  required
                  value={formData.uhrzeit}
                  onChange={handleChange}
                  className="w-full border border-border rounded-lg px-4 py-2.5 text-text focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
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

            <div className="grid sm:grid-cols-2 gap-4">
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
            </div>

            <div>
              <label
                htmlFor="beratungsart"
                className="block text-sm font-medium text-text mb-1"
              >
                Art der Beratung
              </label>
              <select
                id="beratungsart"
                name="beratungsart"
                value={formData.beratungsart}
                onChange={handleChange}
                className="w-full border border-border rounded-lg px-4 py-2.5 text-text focus:outline-none focus:ring-2 focus:ring-accent"
              >
                <option value="">Bitte wählen</option>
                <option value="Fliesenberatung">Fliesenberatung</option>
                <option value="Badplanung">Badplanung</option>
                <option value="Sanierung">Sanierung</option>
                <option value="Sonstiges">Sonstiges</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="nachricht"
                className="block text-sm font-medium text-text mb-1"
              >
                Nachricht
              </label>
              <textarea
                id="nachricht"
                name="nachricht"
                rows={4}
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
              <p className="text-green-600 font-medium">Vielen Dank für Ihre Terminanfrage! Wir bestätigen Ihren Termin in Kürze.</p>
            )}
            {submitStatus === "error" && (
              <p className="text-red-600 font-medium">Es gab einen Fehler. Bitte versuchen Sie es erneut.</p>
            )}

            <button
              type="submit"
              disabled={submitStatus === "sending"}
              className="w-full bg-accent text-white py-3 rounded-lg font-semibold hover:bg-accent-hover transition-colors disabled:opacity-50"
            >
              {submitStatus === "sending" ? "Wird gesendet..." : "Termin anfragen"}
            </button>
          </form>
        </div>
      </section>
    </>
  );
}

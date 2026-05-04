"use client";

import { useState } from "react";
import PageHero from "@/components/PageHero";

export default function Stammkundeninfo() {
  const [formData, setFormData] = useState({
    anrede: "",
    vorname: "",
    nachname: "",
    email: "",
    interesse: "",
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
        body: JSON.stringify({ ...formData, type: "stammkundeninfo" }),
      });
      if (res.ok) {
        setSubmitStatus("sent");
        setFormData({ anrede: "", vorname: "", nachname: "", email: "", interesse: "", datenschutz: false });
      } else {
        setSubmitStatus("error");
      }
    } catch {
      setSubmitStatus("error");
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <>
      <PageHero
        title="Stammkundeninfo"
        subtitle="Mit unserer regelmäßigen Stammkunden-Info halten wir Sie immer informiert"
      />

      <section className="max-w-xl mx-auto px-4 py-16">
        <div className="bg-white rounded-xl shadow-md p-8">
          <h2 className="text-2xl font-bold text-primary-dark mb-2">
            Newsletter-Anmeldung
          </h2>
          <p className="text-text-light mb-6">
            Mit unserer regelmäßigen Stammkunden-Info halten wir Sie immer
            informiert über aktuelle Angebote und Neuheiten.
          </p>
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
                <option value="Firma">Firma</option>
              </select>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="vorname"
                  className="block text-sm font-medium text-text mb-1"
                >
                  Vorname *
                </label>
                <input
                  type="text"
                  id="vorname"
                  name="vorname"
                  required
                  value={formData.vorname}
                  onChange={handleChange}
                  className="w-full border border-border rounded-lg px-4 py-2.5 text-text focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
              <div>
                <label
                  htmlFor="nachname"
                  className="block text-sm font-medium text-text mb-1"
                >
                  Nachname *
                </label>
                <input
                  type="text"
                  id="nachname"
                  name="nachname"
                  required
                  value={formData.nachname}
                  onChange={handleChange}
                  className="w-full border border-border rounded-lg px-4 py-2.5 text-text focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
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
                htmlFor="interesse"
                className="block text-sm font-medium text-text mb-1"
              >
                Interesse
              </label>
              <select
                id="interesse"
                name="interesse"
                value={formData.interesse}
                onChange={handleChange}
                className="w-full border border-border rounded-lg px-4 py-2.5 text-text focus:outline-none focus:ring-2 focus:ring-accent"
              >
                <option value="">Bitte wählen</option>
                <option value="Privat">Privat</option>
                <option value="Gewerblich">Gewerblich</option>
                <option value="Architekten">Architekten</option>
              </select>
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
              <p className="text-green-600 font-medium">Vielen Dank für Ihre Anmeldung! Sie erhalten in Kürze eine Bestätigungs-E-Mail.</p>
            )}
            {submitStatus === "error" && (
              <p className="text-red-600 font-medium">Es gab einen Fehler. Bitte versuchen Sie es erneut.</p>
            )}

            <button
              type="submit"
              disabled={submitStatus === "sending"}
              className="w-full bg-accent text-white py-3 rounded-lg font-semibold hover:bg-accent-hover transition-colors disabled:opacity-50"
            >
              {submitStatus === "sending" ? "Wird gesendet..." : "Anmelden"}
            </button>
          </form>
        </div>
      </section>
    </>
  );
}

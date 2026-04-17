"use client";

import { useState } from "react";
import { Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import Link from "next/link";

interface FormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  datenschutz: boolean;
}

const services = [
  "Innenanstrich",
  "Fassadenanstrich",
  "Tapezieren",
  "Bodenbeläge",
  "Sonstiges",
];

type FormStatus = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
    datenschutz: false,
  });
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      newErrors.name = "Bitte geben Sie Ihren Namen ein (mind. 2 Zeichen).";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email || !emailRegex.test(formData.email)) {
      newErrors.email = "Bitte geben Sie eine gültige E-Mail-Adresse ein.";
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      newErrors.message = "Bitte beschreiben Sie Ihr Anliegen (mind. 10 Zeichen).";
    }

    if (!formData.datenschutz) {
      newErrors.datenschutz = "Bitte stimmen Sie der Datenschutzerklärung zu.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("loading");

    try {
      // HIER: Echten API-Endpunkt einfügen
      // Beispiel: await fetch('/api/contact', { method: 'POST', body: JSON.stringify(formData) })
      await new Promise((resolve) => setTimeout(resolve, 1500)); // Simuliert API-Call
      setStatus("success");
      setFormData({
        name: "", email: "", phone: "", service: "", message: "", datenschutz: false,
      });
    } catch {
      setStatus("error");
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const newValue =
      type === "checkbox" ? (e.target as HTMLInputElement).checked : value;
    setFormData((prev) => ({ ...prev, [name]: newValue }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  if (status === "success") {
    return (
      <div className="text-center py-12">
        <CheckCircle size={56} className="text-green-500 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Nachricht gesendet!</h3>
        <p className="text-gray-600 mb-6">
          Vielen Dank! Wir melden uns innerhalb von 24 Stunden bei Ihnen.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="text-[#1e3a8a] hover:underline font-medium"
        >
          Neues Formular ausfüllen
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Kontaktformular">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Name */}
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
            Name <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            autoComplete="name"
            required
            aria-required="true"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            placeholder="Max Mustermann"
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#1e3a8a] focus:border-transparent outline-none transition-colors ${
              errors.name ? "border-red-400 bg-red-50" : "border-gray-300"
            }`}
          />
          {errors.name && (
            <p id="name-error" className="mt-1 text-red-600 text-xs" role="alert">
              {errors.name}
            </p>
          )}
        </div>

        {/* E-Mail */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
            E-Mail <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            autoComplete="email"
            required
            aria-required="true"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            placeholder="max@beispiel.de"
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#1e3a8a] focus:border-transparent outline-none transition-colors ${
              errors.email ? "border-red-400 bg-red-50" : "border-gray-300"
            }`}
          />
          {errors.email && (
            <p id="email-error" className="mt-1 text-red-600 text-xs" role="alert">
              {errors.email}
            </p>
          )}
        </div>

        {/* Telefon */}
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
            Telefon <span className="text-gray-400 text-xs">(optional)</span>
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            autoComplete="tel"
            placeholder="0731 123 456"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1e3a8a] focus:border-transparent outline-none transition-colors"
          />
        </div>

        {/* Leistung */}
        <div>
          <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-1">
            Gewünschte Leistung <span className="text-gray-400 text-xs">(optional)</span>
          </label>
          <select
            id="service"
            name="service"
            value={formData.service}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1e3a8a] focus:border-transparent outline-none transition-colors bg-white"
          >
            <option value="">Bitte wählen...</option>
            {services.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        {/* Nachricht */}
        <div className="sm:col-span-2">
          <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
            Ihre Nachricht <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            aria-required="true"
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-error" : undefined}
            rows={5}
            placeholder="Beschreiben Sie Ihr Projekt (Raumgröße, Zustand, Wünsche...)"
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#1e3a8a] focus:border-transparent outline-none transition-colors resize-none ${
              errors.message ? "border-red-400 bg-red-50" : "border-gray-300"
            }`}
          />
          {errors.message && (
            <p id="message-error" className="mt-1 text-red-600 text-xs" role="alert">
              {errors.message}
            </p>
          )}
        </div>

        {/* Datenschutz */}
        <div className="sm:col-span-2">
          <label className="flex items-start gap-3 cursor-pointer group">
            <input
              type="checkbox"
              name="datenschutz"
              id="datenschutz"
              checked={formData.datenschutz}
              onChange={handleChange}
              required
              aria-required="true"
              aria-invalid={!!errors.datenschutz}
              className="mt-0.5 w-5 h-5 text-[#1e3a8a] border-gray-300 rounded focus:ring-[#1e3a8a] flex-shrink-0 cursor-pointer"
            />
            <span className="text-sm text-gray-600">
              Ich habe die{" "}
              <Link
                href="/datenschutz"
                className="text-[#1e3a8a] underline hover:no-underline"
                target="_blank"
              >
                Datenschutzerklärung
              </Link>{" "}
              gelesen und bin damit einverstanden, dass meine Daten zur Bearbeitung meiner
              Anfrage verwendet werden.{" "}
              <span className="text-red-500" aria-hidden="true">*</span>
            </span>
          </label>
          {errors.datenschutz && (
            <p className="mt-1 text-red-600 text-xs ml-8" role="alert">
              {errors.datenschutz}
            </p>
          )}
        </div>
      </div>

      {status === "error" && (
        <div className="mt-4 flex items-center gap-2 text-red-600 bg-red-50 rounded-lg p-3" role="alert">
          <AlertCircle size={20} className="flex-shrink-0" />
          <span className="text-sm">
            Leider ist ein Fehler aufgetreten. Bitte rufen Sie uns direkt an oder schreiben Sie uns eine E-Mail.
          </span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="mt-6 w-full flex items-center justify-center gap-2 bg-[#ea580c] hover:bg-[#c2410c] disabled:bg-gray-300 text-white font-semibold px-6 py-4 rounded-lg transition-colors text-lg"
        aria-label={status === "loading" ? "Formular wird gesendet..." : "Anfrage kostenlos senden"}
      >
        {status === "loading" ? (
          <>
            <Loader2 size={20} className="animate-spin" />
            Wird gesendet...
          </>
        ) : (
          <>
            <Send size={20} />
            Kostenlose Anfrage senden
          </>
        )}
      </button>

      <p className="mt-3 text-center text-xs text-gray-500">
        * Pflichtfelder | Wir antworten innerhalb von 24 Stunden
      </p>
    </form>
  );
}

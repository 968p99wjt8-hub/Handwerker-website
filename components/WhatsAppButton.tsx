"use client";

import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  // HIER: Echte WhatsApp-Nummer einfügen (nur Ziffern, mit Ländervorwahl ohne +)
  const whatsappNumber = "4973112345670";
  const message = encodeURIComponent(
    "Hallo, ich interessiere mich für Ihre Malerleistungen und hätte gerne ein Angebot."
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white font-semibold px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 group"
      aria-label="Kontakt über WhatsApp aufnehmen"
    >
      <MessageCircle size={24} className="flex-shrink-0" />
      <span className="hidden sm:inline text-sm">WhatsApp</span>
    </a>
  );
}

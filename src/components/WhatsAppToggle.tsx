import { useState } from "react";

const WHATSAPP_NUMBER = "919999999999"; // replace with real number
const presetMessage =
  "Hello Vanzara Studio, I'd like to know more about your wholesale catalogue.";

export function WhatsAppToggle() {
  const [open, setOpen] = useState(false);

  const link = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(presetMessage)}`;

  return (
    <div className="fixed bottom-5 right-5 md:bottom-8 md:right-8 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-[300px] bg-offwhite border border-border shadow-2xl overflow-hidden fade-up">
          <div className="bg-sage/90 text-charcoal px-5 py-4 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-offwhite flex items-center justify-center">
              <WhatsAppIcon className="w-5 h-5 text-sage" />
            </div>
            <div>
              <div className="font-display text-base leading-tight">Vanzara Studio</div>
              <div className="text-[10px] tracking-[0.28em] uppercase opacity-80">
                Typically replies in 1h
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="ml-auto text-charcoal/70 hover:text-charcoal text-lg leading-none"
            >
              ×
            </button>
          </div>
          <div className="p-5 space-y-4 bg-oat/40">
            <div className="bg-offwhite border border-border/60 p-3 text-sm leading-relaxed text-charcoal/80 rounded-sm">
              Namaste 🙏 — for catalogues, MOQs or custom orders, write to us on
              WhatsApp. We craft only 1,000 pieces a month, so early bookings
              are kindly appreciated.
            </div>
            <a
              href={link}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 w-full bg-charcoal text-offwhite py-3 text-[11px] tracking-[0.32em] uppercase hover:bg-charcoal/90 transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              Start chat
            </a>
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Open WhatsApp chat"
        className="group relative w-14 h-14 rounded-full bg-sage text-charcoal shadow-lg flex items-center justify-center hover:scale-105 transition-transform"
      >
        <span className="absolute inset-0 rounded-full bg-sage animate-ping opacity-30" />
        <WhatsAppIcon className="w-6 h-6 relative" />
      </button>
    </div>
  );
}

function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.82 11.82 0 0 1 8.413 3.488 11.82 11.82 0 0 1 3.48 8.414c-.003 6.555-5.338 11.89-11.893 11.89a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.519 5.265l-.999 3.648 3.969-1.612zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
    </svg>
  );
}

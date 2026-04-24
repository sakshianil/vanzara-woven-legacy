import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { WhatsAppToggle } from "@/components/WhatsAppToggle";

export const Route = createFileRoute("/wholesale")({
  head: () => ({
    meta: [
      { title: "Wholesale — Vanzara Studio" },
      {
        name: "description",
        content:
          "Open a wholesale account with Vanzara Studio. MOQ 50 units / style. Pan-India shipping. Custom labelling on request.",
      },
    ],
  }),
  component: Wholesale,
});

function Wholesale() {
  return (
    <div className="min-h-screen bg-offwhite">
      <SiteHeader />

      <section className="pt-32 md:pt-40 px-6 md:px-12 pb-16">
        <div className="mx-auto max-w-[1400px] grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-7">
            <div className="text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-6">
              Wholesale · B2B
            </div>
            <h1 className="font-display text-6xl md:text-8xl leading-[0.95]">
              Stocked by the
              <br />
              <span className="italic text-sage">considered few.</span>
            </h1>
          </div>
          <p className="md:col-span-5 text-lg text-charcoal/75 leading-relaxed self-end">
            Vanzara Studio works with multi-brand boutiques, online retailers
            and small department stores across India. We are accepting new
            partners for Winter '26 and Spring '27.
          </p>
        </div>
      </section>

      <section className="px-6 md:px-12 py-20">
        <div className="mx-auto max-w-[1400px] grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
          {[
            ["MOQ", "50 units", "per style, mixed sizes"],
            ["Lead time", "6 weeks", "from PO confirmation"],
            ["Capacity", "1,000 / mo", "across all styles"],
            ["Custom labels", "Available", "from 200 units"],
            ["Payment", "30 / 70", "advance / on dispatch"],
            ["Shipping", "Pan-India", "DTDC, Bluedart, Delhivery"],
          ].map(([k, v, sub]) => (
            <div key={k} className="bg-offwhite p-8 md:p-10">
              <div className="text-[10px] tracking-[0.4em] uppercase text-muted-foreground">
                {k}
              </div>
              <div className="font-display text-3xl md:text-4xl mt-3">{v}</div>
              <div className="text-sm text-charcoal/60 mt-2">{sub}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 md:px-12 py-28 bg-oat/40">
        <div className="mx-auto max-w-[800px] text-center">
          <h2 className="font-display text-5xl md:text-6xl">
            Request the <span className="italic">Winter '26 catalogue.</span>
          </h2>
          <p className="mt-6 text-charcoal/75">
            Send us your store name and city — we'll dispatch the linesheet
            and a fabric swatch booklet within two working days.
          </p>
          <form className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-3 text-left">
            <input
              required
              placeholder="Your name"
              className="bg-offwhite border border-border px-5 py-4 text-sm focus:outline-none focus:border-charcoal"
            />
            <input
              required
              placeholder="Store name"
              className="bg-offwhite border border-border px-5 py-4 text-sm focus:outline-none focus:border-charcoal"
            />
            <input
              type="email"
              required
              placeholder="Email"
              className="bg-offwhite border border-border px-5 py-4 text-sm focus:outline-none focus:border-charcoal md:col-span-1"
            />
            <input
              placeholder="City"
              className="bg-offwhite border border-border px-5 py-4 text-sm focus:outline-none focus:border-charcoal md:col-span-1"
            />
            <textarea
              placeholder="A short note (optional)"
              rows={4}
              className="bg-offwhite border border-border px-5 py-4 text-sm focus:outline-none focus:border-charcoal md:col-span-2"
            />
            <button
              type="submit"
              className="md:col-span-2 bg-charcoal text-offwhite py-4 text-[11px] tracking-[0.32em] uppercase hover:bg-charcoal/90"
            >
              Request catalogue
            </button>
          </form>
        </div>
      </section>

      <SiteFooter />
      <WhatsAppToggle />
    </div>
  );
}

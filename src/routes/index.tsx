import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { WhatsAppToggle } from "@/components/WhatsAppToggle";
import { CardiganShowcase } from "@/components/CardiganShowcase";
import { ProcessShowcase } from "@/components/ProcessShowcase";
import heroImg from "@/assets/hero-knitwear.jpg";
import flatlay from "@/assets/flatlay-knit.jpg";
import knitTexture from "@/assets/knit-texture.jpg";
import portrait from "@/assets/model-portrait.jpg";
import hangtag from "@/assets/hangtag.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vanzara Studio — Knitwear Atelier · Made with care since 1990" },
      {
        name: "description",
        content:
          "Vanzara Studio crafts ladies cardigans and knitwear in Punjab, India. A B2B atelier producing 1,000 pieces a month for considered wholesalers since 1990.",
      },
      { property: "og:title", content: "Vanzara Studio — Knitwear Atelier" },
      {
        property: "og:description",
        content: "Made with care since 1990. Slow-fashion knitwear for wholesalers.",
      },
      { property: "og:image", content: heroImg },
      { name: "twitter:image", content: heroImg },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div className="min-h-screen bg-offwhite text-charcoal overflow-x-hidden">
      <SiteHeader />
      <Hero />
      <Marquee />
      <CardiganShowcase />
      <Philosophy />
      <Editorial />
      <ProcessShowcase />
      <BrandSystem />
      <Capacity />
      <CTA />
      <SiteFooter />
      <WhatsAppToggle />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen pt-20 grid grid-cols-1 md:grid-cols-12 gap-0">
      <div className="md:col-span-7 relative order-2 md:order-1 flex flex-col justify-end px-6 md:px-12 pb-16 pt-12">
        <div className="text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-8 fade-up">
          Atelier · Est. 1990 · Punjab, India
        </div>
        <h1 className="font-display text-[14vw] md:text-[8.5vw] leading-[0.92] tracking-[-0.02em] fade-up">
          A quiet
          <br />
          house of
          <br />
          <span className="italic text-sage">knitwear.</span>
        </h1>
        <p className="mt-10 max-w-md text-base md:text-lg text-charcoal/75 leading-relaxed fade-up">
          Vanzara Studio knits ladies cardigans, one stitch at a time, for the
          wholesalers and boutiques shaping how India dresses for winter.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-6 fade-up">
          <a
            href="#wholesale"
            className="inline-flex items-center bg-charcoal text-offwhite px-7 py-4 text-[11px] tracking-[0.32em] uppercase hover:bg-charcoal/90"
          >
            Open Wholesale
          </a>
          <a
            href="#collection"
            className="inline-flex items-center text-[11px] tracking-[0.32em] uppercase border-b border-charcoal/40 pb-1"
          >
            View the Collection →
          </a>
        </div>
      </div>

      <div className="md:col-span-5 relative order-1 md:order-2 min-h-[60vh] md:min-h-screen">
        <img
          src={heroImg}
          alt="Indian woman wearing a hand-knitted cream cardigan in soft window light"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute bottom-6 left-6 right-6 md:left-8 md:right-auto bg-offwhite/90 backdrop-blur-sm px-5 py-4 max-w-[260px]">
          <div className="text-[9px] tracking-[0.4em] uppercase text-muted-foreground">
            Winter '26 — Look 04
          </div>
          <div className="font-display italic text-lg mt-1">The Oat Cable</div>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = [
    "Made with care since 1990",
    "1,000 pieces / month",
    "Hand-finished in Ludhiana",
    "Slow fashion · Small batch",
    "B2B Wholesale · Pan India",
  ];
  return (
    <div className="bg-charcoal text-offwhite py-5 overflow-hidden border-y border-charcoal/20">
      <div className="flex marquee whitespace-nowrap">
        {[...items, ...items, ...items].map((t, i) => (
          <span
            key={i}
            className="font-display italic text-2xl md:text-3xl px-10 flex items-center gap-10"
          >
            {t}
            <span className="text-sage">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Philosophy() {
  return (
    <section id="collection" className="px-6 md:px-12 py-28 md:py-40 grain">
      <div className="mx-auto max-w-[1200px] grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-20 items-end">
        <div className="md:col-span-5">
          <div className="text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-6">
            01 — Philosophy
          </div>
          <h2 className="font-display text-5xl md:text-6xl leading-[1.02]">
            Knitted slowly,
            <br />
            <span className="italic">in the same town,</span>
            <br />
            for thirty-six winters.
          </h2>
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <p className="text-lg leading-relaxed text-charcoal/80">
            We started in 1990 with two flat-bed machines and a small bench of
            women who knew how to finish a seam by hand. Not much has changed.
            Today Vanzara Studio still makes about a thousand cardigans every
            month — soft, structured, and quiet enough to wear for years.
          </p>
          <p className="mt-6 text-lg leading-relaxed text-charcoal/80">
            We sell only to wholesalers and boutiques who value the same
            patience. Each order is cut to fit your floor, packed in
            unbleached kraft, and signed off by the person who finished it.
          </p>
          <div className="mt-10 grid grid-cols-3 gap-6 border-t border-border pt-8">
            {[
              ["36", "Years of practice"],
              ["1,000", "Pieces per month"],
              ["100%", "Hand-finished"],
            ].map(([k, v]) => (
              <div key={k}>
                <div className="font-display text-3xl md:text-4xl">{k}</div>
                <div className="text-[10px] tracking-[0.32em] uppercase text-muted-foreground mt-2">
                  {v}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Editorial() {
  return (
    <section className="px-6 md:px-12 pb-28">
      <div className="mx-auto max-w-[1400px] grid grid-cols-12 gap-4 md:gap-6">
        <figure className="col-span-12 md:col-span-7 relative aspect-[4/5] overflow-hidden">
          <img src={flatlay} alt="Folded sage and oat cardigans on linen" loading="lazy" className="w-full h-full object-cover" />
        </figure>
        <figure className="col-span-12 md:col-span-5 relative aspect-[4/5] overflow-hidden">
          <img src={portrait} alt="Indian model wearing sage knit cardigan" loading="lazy" className="w-full h-full object-cover" />
          <figcaption className="absolute bottom-4 left-4 right-4 text-offwhite text-[10px] tracking-[0.32em] uppercase bg-charcoal/40 backdrop-blur-sm px-3 py-2">
            The Sage V — winter '26
          </figcaption>
        </figure>
        <figure className="col-span-6 md:col-span-4 relative aspect-square overflow-hidden">
          <img src={knitTexture} alt="Macro knit detail" loading="lazy" className="w-full h-full object-cover" />
        </figure>
        <div className="col-span-6 md:col-span-4 bg-sage/40 p-8 flex flex-col justify-between aspect-square">
          <div className="text-[10px] tracking-[0.4em] uppercase">Signature stitch</div>
          <div>
            <div className="font-display italic text-3xl leading-tight">
              "A cardigan that ages like a good linen sheet."
            </div>
            <div className="text-[10px] tracking-[0.32em] uppercase mt-4 text-charcoal/70">
              — Studio note, 2024
            </div>
          </div>
        </div>
        <figure className="col-span-12 md:col-span-4 relative aspect-square overflow-hidden">
          <img src={hangtag} alt="Kraft hangtag with twine" loading="lazy" className="w-full h-full object-cover" />
        </figure>
      </div>
    </section>
  );
}

function Palette() {
  const colors = [
    { name: "Oat Milk Beige", hex: "#F5E9DC", style: { background: "#F5E9DC" } },
    { name: "Warm Sand", hex: "#E6D3C3", style: { background: "#E6D3C3" } },
    { name: "Muted Sage", hex: "#A8B5A2", style: { background: "#A8B5A2" } },
    { name: "Soft Charcoal", hex: "#3A3A3A", style: { background: "#3A3A3A" } },
    { name: "Off White", hex: "#FAF7F2", style: { background: "#FAF7F2" } },
  ];
  return (
    <section className="px-6 md:px-12 py-28 bg-oat/40">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-4">
              02 — Materials & House Palette
            </div>
            <h2 className="font-display text-5xl md:text-6xl leading-[1.02] max-w-2xl">
              The colour of <span className="italic">a quiet morning.</span>
            </h2>
          </div>
          <p className="max-w-sm text-charcoal/75">
            Five tones, drawn from oats steeping, hand-loomed linen, and the
            sage growing behind the workshop. Every season returns to them.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6">
          {colors.map((c, i) => (
            <div key={c.hex} className="group">
              <div
                style={c.style}
                className="aspect-[4/5] border border-border/40 transition-transform duration-700 group-hover:scale-[0.97]"
              />
              <div className="mt-4 flex items-baseline justify-between">
                <div>
                  <div className="text-[10px] tracking-[0.32em] uppercase text-muted-foreground">
                    0{i + 1}
                  </div>
                  <div className="font-display text-lg mt-1">{c.name}</div>
                </div>
                <div className="text-[10px] tracking-[0.2em] text-charcoal/60">{c.hex}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BrandSystem() {
  const items = [
    {
      n: "01",
      t: "Woven labels",
      d: "Damask labels in off-white with charcoal thread, sewn into every neckline.",
    },
    {
      n: "02",
      t: "Kraft hangtags",
      d: "Recycled 350gsm kraft, jute twine, single-colour letterpress. Cost-light, look heavy.",
    },
    {
      n: "03",
      t: "Pulp packaging",
      d: "Unbleached corrugated mailers stacked twelve to a master carton — built for bulk.",
    },
    {
      n: "04",
      t: "Message cards",
      d: "Soft sage card stock with a single line: Made with care since 1990.",
    },
  ];
  return (
    <section id="wholesale" className="px-6 md:px-12 py-28 md:py-36">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          <div className="md:col-span-5">
            <div className="text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-4">
              03 — The Brand System
            </div>
            <h2 className="font-display text-5xl md:text-6xl leading-[1.02]">
              Built for the floor,
              <br />
              <span className="italic">finished for the rack.</span>
            </h2>
          </div>
          <p className="md:col-span-6 md:col-start-7 text-lg text-charcoal/75 leading-relaxed">
            Every piece of our identity is engineered for bulk manufacturing —
            kraft, woven, single-ink — yet placed with the patience of a
            retail brand. Tactile, minimal, and ready for any boutique in
            India.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-border">
          {items.map((it) => (
            <div key={it.n} className="bg-offwhite p-8 md:p-10 hover:bg-oat/40 transition-colors min-h-[260px] flex flex-col justify-between">
              <div className="text-[10px] tracking-[0.4em] uppercase text-muted-foreground">
                {it.n}
              </div>
              <div>
                <div className="font-display text-2xl md:text-3xl">{it.t}</div>
                <p className="mt-3 text-sm text-charcoal/70 leading-relaxed">{it.d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Capacity() {
  return (
    <section className="px-6 md:px-12 py-28 bg-charcoal text-offwhite">
      <div className="mx-auto max-w-[1400px] grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        <div className="md:col-span-7">
          <div className="text-[10px] tracking-[0.4em] uppercase text-offwhite/60 mb-6">
            04 — Capacity
          </div>
          <h2 className="font-display text-5xl md:text-7xl leading-[0.98]">
            One thousand
            <br />
            <span className="italic text-sage">cardigans a month.</span>
            <br />
            That is on purpose.
          </h2>
        </div>
        <div className="md:col-span-5 space-y-6 text-offwhite/80 leading-relaxed">
          <p>
            We could produce more. We choose not to. A thousand pieces is the
            number our team can finish without losing the hand of the maker.
          </p>
          <p>
            For wholesalers, that means consistent stitch, consistent dye-lot,
            and a partner who answers the phone. For your customer, it means a
            cardigan that will last longer than the trend.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center text-[11px] tracking-[0.32em] uppercase border-b border-offwhite/50 pb-1 hover:border-offwhite"
          >
            Reserve a production slot →
          </a>
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section id="contact" className="px-6 md:px-12 py-28 md:py-40 text-center">
      <div className="text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-8">
        Wholesale enquiries
      </div>
      <h2 className="font-display text-6xl md:text-[10vw] leading-[0.9]">
        Made with care
        <br />
        <span className="italic text-sage">since 1990.</span>
      </h2>
      <p className="mt-10 max-w-lg mx-auto text-charcoal/75 text-lg">
        Open a wholesale account, request the season's catalogue, or simply say
        hello. We answer within a day, in any language you write us in.
      </p>
      <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
        <a
          href="mailto:hello@vanzarastudio.in"
          className="bg-charcoal text-offwhite px-8 py-4 text-[11px] tracking-[0.32em] uppercase hover:bg-charcoal/90"
        >
          hello@vanzarastudio.in
        </a>
        <a
          href="https://wa.me/919999999999"
          target="_blank"
          rel="noreferrer"
          className="border border-charcoal text-charcoal px-8 py-4 text-[11px] tracking-[0.32em] uppercase hover:bg-charcoal hover:text-offwhite transition-colors"
        >
          Chat on WhatsApp
        </a>
      </div>
      <div className="mt-20 inline-block">
        <div className="border border-charcoal/30 rounded-full px-12 py-10">
          <div className="font-display text-3xl tracking-[0.2em]">VANZARA</div>
          <div className="font-display text-xl tracking-[0.32em] mt-1">STUDIO</div>
          <div className="flex items-center justify-center gap-3 mt-3">
            <div className="w-10 h-px bg-charcoal/40" />
            <div className="w-1.5 h-1.5 bg-charcoal/60 rounded-full" />
            <div className="w-10 h-px bg-charcoal/40" />
          </div>
          <div className="font-display italic text-base mt-2">Since 1990</div>
        </div>
      </div>
    </section>
  );
}

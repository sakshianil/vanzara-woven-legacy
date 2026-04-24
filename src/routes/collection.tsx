import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { WhatsAppToggle } from "@/components/WhatsAppToggle";
import oat from "@/assets/cardigan-oat.jpg";
import sand from "@/assets/cardigan-sand.jpg";
import sage from "@/assets/cardigan-sage.jpg";
import charcoal from "@/assets/cardigan-charcoal.jpg";
import offwhite from "@/assets/cardigan-offwhite.jpg";
import rose from "@/assets/cardigan-rose.jpg";
import terracotta from "@/assets/cardigan-terracotta.jpg";
import navy from "@/assets/cardigan-navy.jpg";

export const Route = createFileRoute("/collection")({
  head: () => ({
    meta: [
      { title: "Collection — Vanzara Studio" },
      { name: "description", content: "Winter '26 cardigan collection by Vanzara Studio." },
      { property: "og:image", content: oat },
    ],
  }),
  component: Collection,
});

const pieces = [
  { name: "The Oat Cable", code: "VS-26-01", color: "Oat Milk", hex: "#F5E9DC", img: oat },
  { name: "The Sand Wrap", code: "VS-26-02", color: "Warm Sand", hex: "#E6D3C3", img: sand },
  { name: "The Sage Cable", code: "VS-26-03", color: "Muted Sage", hex: "#A8B5A2", img: sage },
  { name: "The Charcoal Crew", code: "VS-26-04", color: "Soft Charcoal", hex: "#3A3A3A", img: charcoal },
  { name: "The Off-White Boxy", code: "VS-26-05", color: "Off White", hex: "#FAF7F2", img: offwhite },
  { name: "The Rose Wrap", code: "VS-26-06", color: "Dusty Rose", hex: "#D4A5A5", img: rose },
  { name: "The Terracotta Long", code: "VS-26-07", color: "Terracotta", hex: "#B5705A", img: terracotta },
  { name: "The Indigo V", code: "VS-26-08", color: "Deep Indigo", hex: "#2C3848", img: navy },
];

function Collection() {
  return (
    <div className="min-h-screen bg-offwhite">
      <SiteHeader />
      <section className="pt-32 md:pt-40 px-6 md:px-12 pb-20">
        <div className="mx-auto max-w-[1400px]">
          <div className="text-[10px] tracking-[0.4em] uppercase text-muted-foreground">
            Winter '26
          </div>
          <h1 className="font-display text-6xl md:text-8xl leading-[0.95] mt-6 max-w-3xl">
            One cardigan, <span className="italic text-sage">eight tones.</span>
          </h1>
          <p className="mt-8 max-w-lg text-charcoal/75 text-lg">
            Our signature cable cardigan, offered in sizes XS–XXL across eight
            house colours. Minimum fifty pieces per style — mix freely within
            a carton. Lead time, six weeks.
          </p>
        </div>
      </section>

      <section className="px-6 md:px-12 pb-32">
        <div className="mx-auto max-w-[1400px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
          {pieces.map((p, i) => (
            <article key={p.code} className="group">
              <div className="aspect-[4/5] overflow-hidden bg-oat/40 flex items-center justify-center">
                <img
                  src={p.img}
                  alt={`${p.name} cardigan in ${p.color}`}
                  loading="lazy"
                  className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="mt-5 flex items-baseline justify-between gap-4">
                <div>
                  <div className="text-[10px] tracking-[0.32em] uppercase text-muted-foreground">
                    0{i + 1} · {p.code}
                  </div>
                  <div className="font-display text-2xl mt-1">{p.name}</div>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    aria-hidden
                    className="inline-block w-3 h-3 rounded-full border border-charcoal/15"
                    style={{ background: p.hex }}
                  />
                  <div className="text-xs tracking-[0.2em] text-charcoal/60">{p.color}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <SiteFooter />
      <WhatsAppToggle />
    </div>
  );
}

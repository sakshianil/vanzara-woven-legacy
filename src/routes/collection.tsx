import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { WhatsAppToggle } from "@/components/WhatsAppToggle";
import flatlay from "@/assets/flatlay-knit.jpg";
import portrait from "@/assets/model-portrait.jpg";
import knit from "@/assets/knit-texture.jpg";
import hero from "@/assets/hero-knitwear.jpg";

export const Route = createFileRoute("/collection")({
  head: () => ({
    meta: [
      { title: "Collection — Vanzara Studio" },
      { name: "description", content: "Winter '26 cardigan collection by Vanzara Studio." },
      { property: "og:image", content: flatlay },
    ],
  }),
  component: Collection,
});

const pieces = [
  { name: "The Oat Cable", code: "VS-26-01", color: "Oat Milk", img: hero },
  { name: "The Sage V", code: "VS-26-02", color: "Muted Sage", img: portrait },
  { name: "The Sand Wrap", code: "VS-26-03", color: "Warm Sand", img: flatlay },
  { name: "The Charcoal Crew", code: "VS-26-04", color: "Soft Charcoal", img: knit },
  { name: "The Off-White Boxy", code: "VS-26-05", color: "Off White", img: flatlay },
  { name: "The Sage Long", code: "VS-26-06", color: "Muted Sage", img: portrait },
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
            Six cardigans, <span className="italic text-sage">one season.</span>
          </h1>
          <p className="mt-8 max-w-lg text-charcoal/75 text-lg">
            Each piece is offered in sizes XS–XXL with minimum orders of 50
            units per style. Lead time, six weeks.
          </p>
        </div>
      </section>

      <section className="px-6 md:px-12 pb-32">
        <div className="mx-auto max-w-[1400px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
          {pieces.map((p, i) => (
            <article key={p.code} className="group">
              <div className="aspect-[4/5] overflow-hidden bg-oat/40">
                <img
                  src={p.img}
                  alt={p.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="mt-5 flex items-baseline justify-between">
                <div>
                  <div className="text-[10px] tracking-[0.32em] uppercase text-muted-foreground">
                    0{i + 1} · {p.code}
                  </div>
                  <div className="font-display text-2xl mt-1">{p.name}</div>
                </div>
                <div className="text-xs tracking-[0.2em] text-charcoal/60">{p.color}</div>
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

import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { WhatsAppToggle } from "@/components/WhatsAppToggle";
import knit from "@/assets/knit-texture.jpg";
import portrait from "@/assets/model-portrait.jpg";
import flatlay from "@/assets/flatlay-knit.jpg";

export const Route = createFileRoute("/journal")({
  head: () => ({
    meta: [
      { title: "Journal — Vanzara Studio" },
      { name: "description", content: "Notes from the atelier — Vanzara Studio journal." },
    ],
  }),
  component: Journal,
});

const posts = [
  {
    img: knit,
    cat: "Material",
    title: "Why we still finish every seam by hand.",
    date: "March 2026",
  },
  {
    img: portrait,
    cat: "Atelier",
    title: "A morning at the Ludhiana workshop.",
    date: "February 2026",
  },
  {
    img: flatlay,
    cat: "Colour",
    title: "On choosing five tones, and staying with them.",
    date: "January 2026",
  },
];

function Journal() {
  return (
    <div className="min-h-screen bg-offwhite">
      <SiteHeader />
      <section className="pt-32 md:pt-40 px-6 md:px-12 pb-16">
        <div className="mx-auto max-w-[1400px]">
          <div className="text-[10px] tracking-[0.4em] uppercase text-muted-foreground">Journal</div>
          <h1 className="font-display text-6xl md:text-8xl mt-6 max-w-3xl leading-[0.95]">
            Slow notes, <span className="italic text-sage">from the atelier.</span>
          </h1>
        </div>
      </section>

      <section className="px-6 md:px-12 pb-32">
        <div className="mx-auto max-w-[1400px] grid grid-cols-1 md:grid-cols-3 gap-10">
          {posts.map((p, i) => (
            <article key={i} className="group cursor-pointer">
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="mt-6">
                <div className="text-[10px] tracking-[0.32em] uppercase text-muted-foreground">
                  {p.cat} · {p.date}
                </div>
                <h2 className="font-display text-2xl md:text-3xl mt-3 leading-tight group-hover:italic transition-all">
                  {p.title}
                </h2>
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

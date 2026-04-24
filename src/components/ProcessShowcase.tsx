import { useEffect, useState } from "react";
import knitting from "@/assets/process-knitting.jpg";
import stitching from "@/assets/process-stitching.jpg";
import pressing from "@/assets/process-pressing.jpg";
import packing from "@/assets/process-packing.jpg";

const steps = [
  {
    n: "01",
    title: "Knitting",
    sub: "Chinese yarn, flat-bed machine",
    desc: "Premium Chinese acrylic and wool-blend yarn is fed into our flat-bed knitting machines, panel by panel, at the pace of the maker.",
    img: knitting,
  },
  {
    n: "02",
    title: "Stitching",
    sub: "Hand-guided tailoring",
    desc: "Each knitted panel is brought to the tailor's bench. Seams are joined and finished on vintage Singer machines, one cardigan at a time.",
    img: stitching,
  },
  {
    n: "03",
    title: "Steam Pressing",
    sub: "Shape, set, soften",
    desc: "Industrial steam presses set the knit's drape and give every cardigan its quiet, finished hand — soft enough to wear straight off the rack.",
    img: pressing,
  },
  {
    n: "04",
    title: "Packing",
    sub: "Kraft, twine, hangtag",
    desc: "Folded with care into unbleached kraft bags, sealed with a jute-twined hangtag, and stacked twelve to a master carton for your floor.",
    img: packing,
  },
];

export function ProcessShowcase() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive((i) => (i + 1) % steps.length), 4000);
    return () => clearInterval(t);
  }, []);

  const step = steps[active];

  return (
    <section className="px-6 md:px-12 py-28 bg-oat/40">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-4">
              02 — Inside the Atelier
            </div>
            <h2 className="font-display text-5xl md:text-6xl leading-[1.02] max-w-2xl">
              From a cone of yarn, <span className="italic">to a folded cardigan.</span>
            </h2>
          </div>
          <p className="max-w-sm text-charcoal/75">
            Four quiet stations in Ludhiana. Each cardigan moves through every
            one of them, finished by the same hands that started it.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
          <div className="md:col-span-7 relative aspect-[4/5] md:aspect-[5/6] overflow-hidden bg-charcoal/5">
            {steps.map((s, i) => (
              <img
                key={s.n}
                src={s.img}
                alt={`${s.title} — ${s.sub}`}
                loading="lazy"
                width={1280}
                height={1600}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                  i === active ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-offwhite">
              <div className="bg-charcoal/70 backdrop-blur-sm px-4 py-2 text-[10px] tracking-[0.32em] uppercase">
                Step {step.n} / 04
              </div>
              <div className="bg-charcoal/70 backdrop-blur-sm px-4 py-2 font-display italic text-sm">
                {step.title}
              </div>
            </div>
          </div>

          <div className="md:col-span-5">
            <ol className="space-y-2">
              {steps.map((s, i) => {
                const isActive = i === active;
                return (
                  <li key={s.n}>
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      className={`w-full text-left border-t border-charcoal/15 py-5 px-1 transition-colors ${
                        isActive ? "bg-offwhite/60" : "hover:bg-offwhite/40"
                      }`}
                    >
                      <div className="flex items-baseline gap-5">
                        <span className="text-[10px] tracking-[0.32em] text-muted-foreground w-8">
                          {s.n}
                        </span>
                        <span
                          className={`font-display text-2xl md:text-3xl transition-colors ${
                            isActive ? "text-charcoal" : "text-charcoal/40"
                          }`}
                        >
                          {s.title}
                        </span>
                        <span className="ml-auto text-[10px] tracking-[0.28em] uppercase text-muted-foreground hidden sm:block">
                          {s.sub}
                        </span>
                      </div>
                      {isActive && (
                        <p className="mt-4 ml-[52px] text-sm md:text-base text-charcoal/75 leading-relaxed max-w-md">
                          {s.desc}
                        </p>
                      )}
                    </button>
                  </li>
                );
              })}
              <li className="border-t border-charcoal/15" />
            </ol>

            <div className="mt-8 flex gap-1.5">
              {steps.map((s, i) => (
                <button
                  key={s.n}
                  type="button"
                  aria-label={`Go to ${s.title}`}
                  onClick={() => setActive(i)}
                  className={`h-px flex-1 transition-colors ${
                    i === active ? "bg-charcoal" : "bg-charcoal/20"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useState } from "react";
import oat from "@/assets/cardigan-oat.jpg";
import sand from "@/assets/cardigan-sand.jpg";
import sage from "@/assets/cardigan-sage.jpg";
import charcoal from "@/assets/cardigan-charcoal.jpg";
import offwhite from "@/assets/cardigan-offwhite.jpg";
import rose from "@/assets/cardigan-rose.jpg";
import terracotta from "@/assets/cardigan-terracotta.jpg";
import navy from "@/assets/cardigan-navy.jpg";

type Variant = {
  name: string;
  hex: string;
  swatch: string;
  bg: string;
  img: string;
};

const variants: Variant[] = [
  { name: "Oat Milk", hex: "#F5E9DC", swatch: "#F5E9DC", bg: "#EFE3D3", img: oat },
  { name: "Warm Sand", hex: "#E6D3C3", swatch: "#E6D3C3", bg: "#DFCBB9", img: sand },
  { name: "Muted Sage", hex: "#A8B5A2", swatch: "#A8B5A2", bg: "#C5CFC0", img: sage },
  { name: "Soft Charcoal", hex: "#3A3A3A", swatch: "#3A3A3A", bg: "#D8D6D2", img: charcoal },
  { name: "Off White", hex: "#FAF7F2", swatch: "#FAF7F2", bg: "#F2EEE6", img: offwhite },
  { name: "Dusty Rose", hex: "#D4A5A5", swatch: "#D4A5A5", bg: "#E8CECE", img: rose },
  { name: "Terracotta", hex: "#B5705A", swatch: "#B5705A", bg: "#D9B5A6", img: terracotta },
  { name: "Deep Indigo", hex: "#2C3848", swatch: "#2C3848", bg: "#C9CDD4", img: navy },
];

export function CardiganShowcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActive((i) => (i + 1) % variants.length);
    }, 3500);
    return () => clearInterval(id);
  }, [paused]);

  const current = variants[active];

  return (
    <section
      className="px-6 md:px-12 py-28 md:py-36 transition-colors duration-1000 ease-out"
      style={{ background: current.bg }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-end mb-14">
          <div className="md:col-span-7">
            <div className="text-[10px] tracking-[0.4em] uppercase text-charcoal/60 mb-6">
              02 — The Signature Cardigan
            </div>
            <h2 className="font-display text-5xl md:text-6xl leading-[1.02] text-charcoal">
              One pattern,
              <br />
              <span className="italic">eight quiet moods.</span>
            </h2>
          </div>
          <p className="md:col-span-5 text-charcoal/75 leading-relaxed">
            The Vanzara cable cardigan, knitted in a single signature stitch and
            offered in eight of our house tones. Order any colour from a minimum
            of fifty pieces — mix freely across a single carton.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-center">
          {/* Image stage */}
          <div className="md:col-span-7 relative aspect-[3/4] md:aspect-[4/5] overflow-hidden">
            {variants.map((v, i) => (
              <img
                key={v.name}
                src={v.img}
                alt={`Vanzara cable cardigan in ${v.name}`}
                loading={i === 0 ? "eager" : "lazy"}
                className="absolute inset-0 w-full h-full object-contain transition-opacity duration-1000 ease-out"
                style={{ opacity: i === active ? 1 : 0 }}
              />
            ))}
            <div className="absolute top-4 left-4 bg-charcoal/80 text-offwhite px-3 py-2 backdrop-blur-sm">
              <div className="text-[9px] tracking-[0.4em] uppercase text-offwhite/60">
                Look {String(active + 1).padStart(2, "0")} / 08
              </div>
            </div>
          </div>

          {/* Right column: name + swatches */}
          <div className="md:col-span-5">
            <div className="border-t border-charcoal/20 pt-8">
              <div className="text-[10px] tracking-[0.4em] uppercase text-charcoal/60">
                Colourway
              </div>
              <div className="mt-3 flex items-baseline justify-between gap-4">
                <div className="font-display italic text-4xl md:text-5xl text-charcoal transition-all duration-700">
                  {current.name}
                </div>
                <div className="text-[10px] tracking-[0.2em] text-charcoal/50">
                  {current.hex}
                </div>
              </div>
              <p className="mt-6 text-sm text-charcoal/70 leading-relaxed">
                Hand-finished cable knit · 100% milled in Ludhiana · Signature
                tonal buttons. Minimum order 50 pieces per style.
              </p>

              <div className="mt-10">
                <div className="text-[10px] tracking-[0.4em] uppercase text-charcoal/60 mb-4">
                  All eight tones
                </div>
                <div className="grid grid-cols-8 gap-2">
                  {variants.map((v, i) => (
                    <button
                      key={v.name}
                      onClick={() => setActive(i)}
                      aria-label={`View ${v.name}`}
                      className="group relative aspect-square border border-charcoal/15 transition-all duration-300 hover:scale-110"
                      style={{
                        background: v.swatch,
                        outline: i === active ? "1px solid #3A3A3A" : "none",
                        outlineOffset: "2px",
                      }}
                    >
                      <span className="sr-only">{v.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-10 flex items-center gap-3">
                {variants.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    aria-label={`Go to slide ${i + 1}`}
                    className="h-px transition-all duration-500"
                    style={{
                      width: i === active ? 40 : 16,
                      background: i === active ? "#3A3A3A" : "rgba(58,58,58,0.25)",
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

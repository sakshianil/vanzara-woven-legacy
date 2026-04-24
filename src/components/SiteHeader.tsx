import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

const nav = [
  { to: "/", label: "Atelier" },
  { to: "/collection", label: "Collection" },
  { to: "/wholesale", label: "Wholesale" },
  { to: "/journal", label: "Journal" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        scrolled ? "bg-background/85 backdrop-blur-md border-b border-border/60" : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 h-16 md:h-20 flex items-center justify-between">
        <Link to="/" className="flex flex-col items-start leading-none">
          <span className="font-display text-xl md:text-2xl tracking-[0.28em] text-charcoal">
            VANZARA
          </span>
          <span className="text-[9px] md:text-[10px] tracking-[0.4em] text-muted-foreground mt-0.5">
            STUDIO · 1990
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="text-[11px] tracking-[0.28em] uppercase text-charcoal/80 hover:text-charcoal transition-colors"
              activeProps={{ className: "text-charcoal font-medium" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <Link
          to="/wholesale"
          className="hidden md:inline-flex items-center text-[11px] tracking-[0.28em] uppercase border-b border-charcoal/60 pb-0.5 hover:border-charcoal"
        >
          Request Catalogue
        </Link>

        <details className="md:hidden">
          <summary className="list-none cursor-pointer">
            <div className="w-6 h-[1px] bg-charcoal mb-1.5" />
            <div className="w-6 h-[1px] bg-charcoal" />
          </summary>
          <div className="absolute right-6 top-16 bg-offwhite border border-border p-6 flex flex-col gap-4 shadow-lg">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} className="text-[11px] tracking-[0.28em] uppercase">
                {n.label}
              </Link>
            ))}
          </div>
        </details>
      </div>
    </header>
  );
}

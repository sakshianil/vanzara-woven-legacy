import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="bg-oat text-charcoal mt-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-20 grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-5">
          <div className="font-display text-3xl tracking-[0.18em]">VANZARA</div>
          <div className="text-[10px] tracking-[0.4em] text-muted-foreground mt-1">STUDIO · SINCE 1990</div>
          <p className="font-display italic text-xl mt-8 max-w-sm leading-snug">
            Made with care since 1990.
          </p>
          <p className="text-sm text-muted-foreground mt-4 max-w-sm">
            A family atelier knitting cardigans for India's most considered
            wholesalers. One thousand pieces a month — every one finished by hand.
          </p>
        </div>

        <div className="md:col-span-3">
          <div className="text-[10px] tracking-[0.4em] text-muted-foreground uppercase mb-5">House</div>
          <ul className="space-y-3 text-sm">
            <li><Link to="/collection">Collection</Link></li>
            <li><Link to="/wholesale">Wholesale</Link></li>
            <li><Link to="/journal">Journal</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <div className="text-[10px] tracking-[0.4em] text-muted-foreground uppercase mb-5">Atelier</div>
          <address className="not-italic text-sm leading-relaxed text-charcoal/80">
            Vanzara Studio<br />
            Knitting Atelier, Ludhiana<br />
            Punjab, India
          </address>
          <a
            href="mailto:hello@vanzarastudio.in"
            className="block mt-4 text-sm border-b border-charcoal/40 pb-0.5 w-fit"
          >
            hello@vanzarastudio.in
          </a>
        </div>
      </div>

      <div className="border-t border-charcoal/15">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-[10px] tracking-[0.32em] uppercase text-charcoal/60">
          <span>© {new Date().getFullYear()} Vanzara Studio</span>
          <span>Knitted in Punjab · Shipped Pan-India</span>
        </div>
      </div>
    </footer>
  );
}

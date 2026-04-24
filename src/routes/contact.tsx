import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { WhatsAppToggle } from "@/components/WhatsAppToggle";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Vanzara Studio" },
      { name: "description", content: "Reach the Vanzara Studio atelier in Ludhiana, Punjab." },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <div className="min-h-screen bg-offwhite">
      <SiteHeader />
      <section className="pt-32 md:pt-40 px-6 md:px-12 pb-20">
        <div className="mx-auto max-w-[1200px] grid grid-cols-1 md:grid-cols-12 gap-16">
          <div className="md:col-span-7">
            <div className="text-[10px] tracking-[0.4em] uppercase text-muted-foreground">Contact</div>
            <h1 className="font-display text-6xl md:text-8xl mt-6 leading-[0.95]">
              Write us <span className="italic text-sage">a line.</span>
            </h1>
            <p className="mt-8 text-lg text-charcoal/75 max-w-md">
              The atelier answers in Hindi, Punjabi and English. For urgent
              orders, WhatsApp is the fastest line.
            </p>
          </div>

          <div className="md:col-span-5 space-y-10">
            <div>
              <div className="text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-3">
                Atelier
              </div>
              <p className="text-charcoal/80 leading-relaxed">
                Vanzara Studio<br />
                Knitting Atelier, Sector 12<br />
                Ludhiana 141001<br />
                Punjab, India
              </p>
            </div>
            <div>
              <div className="text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-3">
                Email
              </div>
              <a href="mailto:hello@vanzarastudio.in" className="border-b border-charcoal/40 pb-0.5">
                hello@vanzarastudio.in
              </a>
            </div>
            <div>
              <div className="text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-3">
                WhatsApp
              </div>
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noreferrer"
                className="border-b border-charcoal/40 pb-0.5"
              >
                +91 99999 99999
              </a>
            </div>
            <div>
              <div className="text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-3">
                Hours
              </div>
              <p className="text-charcoal/80">Mon — Sat · 10:00 to 18:30 IST</p>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
      <WhatsAppToggle />
    </div>
  );
}

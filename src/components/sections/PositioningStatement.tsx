import { ScrollReveal } from "@/components/motion/animations";

const PositioningStatement = () => (
  <section id="positioning" className="bg-background py-16 md:py-20 scroll-mt-24">
    <div className="container mx-auto px-6 md:px-12 max-w-5xl">
      <ScrollReveal>
        <div className="inline-flex items-center gap-3 rounded-full border border-border bg-card px-4 py-2 shadow-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-chocolate-accent" />
          <span className="font-body text-[11px] uppercase tracking-[0.35em] text-muted-foreground">
            Positioning Statement
          </span>
        </div>

        <h2 className="mt-6 font-display text-3xl md:text-4xl lg:text-5xl text-foreground leading-[1.1] max-w-4xl">
          A contemporary dessert brand redefining everyday indulgence through fresh, comforting, and carefully crafted chocolates and baked goods.
        </h2>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-[0.75fr_1.25fr] gap-5 lg:gap-8 items-stretch">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <p className="font-body text-[11px] uppercase tracking-[0.35em] text-muted-foreground">
              Core Position
            </p>
            <p className="mt-5 font-body text-sm md:text-base leading-relaxed text-muted-foreground">
              Guilia is not built around distant luxury. It is built around daily comfort, sharing, gifting, and the small dessert moments people come back to.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card px-6 py-6 md:px-8 md:py-7 shadow-sm">
            <p className="font-display text-lg md:text-xl text-foreground/90 italic leading-relaxed">
              You are not about occasional luxury.
            </p>
            <p className="mt-3 font-display text-xl md:text-2xl text-chocolate-accent italic leading-relaxed">
              "You are about making everyday moments feel special."
            </p>
          </div>
        </div>
      </ScrollReveal>
    </div>
  </section>
);

export default PositioningStatement;

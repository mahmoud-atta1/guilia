import { ScrollReveal } from "@/components/motion/animations";

const offerings = [
  {
    title: "Artisanal Chocolate & Confections",
    desc: "Smooth, rich, and carefully made chocolates that feel indulgent without being overwhelming — perfect for a quiet treat or a thoughtful gift.",
  },
  {
    title: "Fresh Bakery & Cakes",
    desc: "Soft, comforting desserts made for everyday enjoyment as well as special occasions.",
  },
  {
    title: "Gifting & Sharing Boxes",
    desc: "Beautifully put together boxes designed to make gifting simple, warm, and meaningful.",
  },
  {
    title: "Custom Orders & Personalization",
    desc: "Flexible options to personalize cakes and dessert selections, making every order feel unique and considered.",
  },
];

const ProfileIntro = () => (
  <section id="profile" className="bg-chocolate-warm py-14 md:py-16 scroll-mt-24">
    <div className="container mx-auto px-6 md:px-12 max-w-5xl">
      <ScrollReveal>
        <div className="inline-flex items-center gap-3 rounded-full border border-chocolate-cream/10 bg-chocolate-dark/30 px-4 py-2 shadow-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-chocolate-accent" />
          <span className="font-body text-[11px] uppercase tracking-[0.35em] text-chocolate-cream/70">Profile</span>
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-7 lg:gap-12 items-start">
          <div>
            <h2 className="font-display text-4xl md:text-5xl text-chocolate-cream leading-tight">Guilia</h2>
            <p className="mt-4 font-display text-xl md:text-2xl italic leading-relaxed text-chocolate-cream/85">
              Made with a gentle, feminine touch, Guilia keeps indulgence simple, warm, and for everyone.
            </p>
          </div>

          <p className="font-body text-sm md:text-base text-chocolate-cream/75 leading-relaxed">
            Guilia is a modern chocolate and bakery brand created for everyday moments of comfort and joy. As a delivery-first kitchen,
            it brings thoughtfully made desserts straight to your door — fresh, warm, and ready to enjoy. At its heart, Guilia is about care.
            From soft cakes to rich dark chocolates, every detail is designed to feel personal — something to share, gift, or simply enjoy on your own.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.1}>
        <div className="mt-9 border-t border-chocolate-cream/15 pt-8">
          <p className="font-body text-[11px] uppercase tracking-[0.35em] text-chocolate-accent">
            Flagship Offerings
          </p>
          <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
            {offerings.map((offering) => (
              <div
                key={offering.title}
                className="rounded-2xl border border-chocolate-cream/10 bg-chocolate-dark/30 p-5 backdrop-blur-sm"
              >
                <h3 className="font-display text-lg text-chocolate-cream">{offering.title}</h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-chocolate-cream/65">
                  {offering.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </div>
  </section>
);

export default ProfileIntro;

import { ScrollReveal, Parallax } from "@/components/motion/animations";
import heroBg from "@/assets/hero-bg.jpg";
import footerBg from "@/assets/footer-bg.jpg";

const chocolateCake =
  "https://images.pexels.com/photos/2067436/pexels-photo-2067436.jpeg?auto=compress&cs=tinysrgb&w=1200";
const chocolateTruffles =
  "https://images.pexels.com/photos/3465380/pexels-photo-3465380.jpeg?auto=compress&cs=tinysrgb&w=1200";

const images = [
  { src: heroBg, alt: "Dark chocolate pieces", position: "center" },
  { src: footerBg, alt: "Warm chocolate dessert", position: "center" },
  { src: chocolateCake, alt: "Rustic chocolate cake", position: "center" },
  { src: chocolateTruffles, alt: "Artisanal chocolate truffles", position: "center" },
];

const DiscoverStory = () => (
  <section id="story" className="bg-background py-16 md:py-20 overflow-hidden scroll-mt-24">
    <div className="container mx-auto px-6 md:px-12 max-w-6xl">
      <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-12 items-center">
        <div className="grid grid-cols-2 gap-3 md:gap-4">
          {images.map((image, index) => (
            <Parallax key={image.alt} speed={index % 2 === 0 ? 0.12 : -0.08}>
              <img
                src={image.src}
                alt={image.alt}
                className="h-40 md:h-52 w-full rounded-lg object-cover"
                style={{ objectPosition: image.position }}
                loading="lazy"
              />
            </Parallax>
          ))}
        </div>

        <ScrollReveal direction="right" className="text-center lg:text-left">
          <h2 className="font-display text-4xl md:text-5xl text-foreground leading-tight mb-5">
            Discover Our Story
          </h2>
          <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0">
            Guilia was created for everyday moments of comfort and joy, bringing carefully made chocolates and baked goods straight to your door.
          </p>
          <p className="mt-4 font-body text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0">
            Every detail is designed to feel warm, personal, and easy to share.
          </p>
          <a
            href="#profile"
            className="mt-8 inline-flex rounded-full border border-border bg-card px-8 py-3 font-body text-sm font-bold text-foreground transition-colors hover:border-chocolate-accent/50 hover:text-chocolate-accent"
          >
            Our Story
          </a>
        </ScrollReveal>
      </div>
    </div>
  </section>
);

export default DiscoverStory;

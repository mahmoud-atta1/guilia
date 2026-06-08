import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ScrollReveal, StaggerContainer, staggerItem } from "@/components/motion/animations";
import { Dialog, DialogContent } from "@/components/ui/dialog";

import img1 from "@/assets/Screenshot 2026-05-08 182532.png";
import img2 from "@/assets/Screenshot 2026-05-08 182540.png";
import img3 from "@/assets/Screenshot 2026-05-08 182621.png";
import img4 from "@/assets/Screenshot 2026-05-08 182628.png";

type ClientImage = {
  src: string;
  alt: string;
  title: string;
  caption: string;
};

const ClientImages = () => {
  const images = useMemo<ClientImage[]>(
    () => [
      { src: img1, alt: "Guilia premium dessert boxes", title: "Packaging Direction", caption: "Signature orange box concept" },
      { src: img2, alt: "Guilia round and striped dessert packaging", title: "Gift Box System", caption: "Round tin and striped sleeve" },
      { src: img3, alt: "Guilia branded ribbon", title: "Ribbon Detail", caption: "Soft branded gifting finish" },
      { src: img4, alt: "Guilia wrapping paper", title: "Wrapping Paper", caption: "Light pattern for dessert boxes" },
    ],
    [],
  );

  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const open = openIndex !== null;

  return (
    <section id="brand" className="bg-chocolate-warm py-16 md:py-20 scroll-mt-24">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <ScrollReveal className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-3 rounded-full border border-chocolate-cream/10 bg-chocolate-dark/30 px-4 py-2 shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-chocolate-accent" />
            <span className="font-body text-[11px] uppercase tracking-[0.35em] text-chocolate-cream/70">Brand System</span>
          </div>
          <h2 className="mt-5 font-display text-4xl md:text-5xl lg:text-6xl text-chocolate-cream leading-tight">
            Guilia Visual Identity
          </h2>
          <p className="mt-4 font-body text-sm md:text-base text-chocolate-cream/70 leading-relaxed">
            A curated look at the client’s packaging direction, built around warm orange tones,
            refined typography, and gifting details that make the brand feel personal.
          </p>
        </ScrollReveal>

        <StaggerContainer className="mx-auto mt-11 grid max-w-5xl grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">
          {images.map((image, index) => (
            <motion.button
              key={image.src}
              type="button"
              variants={staggerItem}
              onClick={() => setOpenIndex(index)}
              className="group overflow-hidden rounded-[1.5rem] border border-chocolate-cream/10 bg-chocolate-dark/30 p-2 text-left shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-chocolate-accent/40 hover:shadow-xl"
              aria-label={`Open ${image.title}`}
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-[1.1rem] bg-muted">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-chocolate-dark/70 via-chocolate-dark/10 to-transparent opacity-90" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="font-body text-[10px] uppercase tracking-[0.28em] text-chocolate-cream/70">
                    0{index + 1}
                  </p>
                  <h3 className="mt-1 font-display text-xl md:text-2xl leading-tight text-chocolate-cream">
                    {image.title}
                  </h3>
                  <p className="mt-1 font-body text-xs md:text-sm text-chocolate-cream/70">
                    {image.caption}
                  </p>
                </div>
              </div>
            </motion.button>
          ))}
        </StaggerContainer>
      </div>

      <Dialog
        open={open}
        onOpenChange={(nextOpen) => {
          if (!nextOpen) setOpenIndex(null);
        }}
      >
        <DialogContent className="max-w-5xl p-0 overflow-hidden">
          {openIndex !== null && (
            <img
              src={images[openIndex].src}
              alt={images[openIndex].alt}
              className="w-full h-auto max-h-[80vh] object-contain bg-background"
            />
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default ClientImages;

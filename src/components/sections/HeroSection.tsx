import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";
import Navbar from "@/components/layout/Navbar";

const HeroSection = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center overflow-hidden">
      <motion.img
        src={heroBg}
        alt="Dark chocolate arrangement"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ y: bgY }}
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0 bg-chocolate-dark/50" />
      <Navbar />
      <motion.div className="relative z-10 container mx-auto px-6 md:px-12 pt-24" style={{ y: textY, opacity }}>
        <div className="max-w-2xl">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="font-display text-5xl md:text-7xl text-chocolate-cream leading-tight mb-2"
          >
            Guilia
          </motion.h1>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5 }}
            className="font-display text-5xl md:text-7xl text-chocolate-accent italic leading-tight mb-8"
          >
            Everyday Indulgence
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-chocolate-cream/80 font-body text-base md:text-lg leading-relaxed max-w-xl mb-10"
          >
            A contemporary dessert brand redefining everyday indulgence through fresh, comforting,
            and carefully crafted chocolates and baked goods.
          </motion.p>
          <motion.a
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 1.1 }}
            href="#positioning"
            className="inline-block border border-chocolate-cream/50 text-chocolate-cream px-10 py-4 rounded-full font-display text-lg hover:bg-chocolate-cream/10 transition-colors"
          >
            Explore the Brand
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;

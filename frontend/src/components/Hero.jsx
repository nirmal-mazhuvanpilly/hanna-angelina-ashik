import React from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const HERO_BG =
  "https://static.prod-images.emergentagent.com/jobs/f529754a-54da-408d-9c3b-2d5d41d88072/images/9c977163d99cde78aa6c5ab9c0425549ac3e1e8548d5dce49ffc36af378ce89e.png";

const Hero = () => {
  return (
    <section
      data-testid="hero-section"
      className="relative min-h-[100svh] w-full flex items-center justify-center overflow-hidden"
    >
      {/* Background image with cream overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${HERO_BG})` }}
        aria-hidden
      />
      <div className="absolute inset-0 bg-[#FFFDF7]/55 backdrop-blur-[1px]" aria-hidden />

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex items-center justify-center gap-2 mb-6"
        >
          <span className="h-px w-10 bg-[#c98a8a]/60" />
          <p
            data-testid="hero-overline"
            className="font-script text-2xl sm:text-3xl text-[#c98a8a] tracking-wide"
          >
            Turning One!
          </p>
          <span className="h-px w-10 bg-[#c98a8a]/60" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
          data-testid="hero-name"
          className="font-serif tracking-tight text-[#2d3748] text-5xl sm:text-6xl md:text-7xl lg:text-[7.5rem] leading-[0.95]"
        >
          Hanna
          <br />
          <span className="italic font-medium">Angelina Ashik</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45, ease: "easeOut" }}
          className="mt-8 flex flex-col items-center gap-3"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/70 border border-[#f0d9d9] text-[#4a5568]">
            <Sparkles className="w-4 h-4 text-[#c98a8a]" />
            <span className="font-sans text-sm tracking-[0.18em] uppercase">
              You are invited
            </span>
          </div>
          <p
            data-testid="hero-tagline"
            className="font-serif italic text-lg sm:text-xl text-[#4a5568] max-w-xl"
          >
            One whole year of giggles, tiny steps, and a thousand smiles.
            Come celebrate our little sunshine.
          </p>
        </motion.div>

        {/* Floating decorative dots */}
        <div className="pointer-events-none">
          <span className="absolute left-6 top-24 w-3 h-3 rounded-full bg-[#F7D4D4] animate-float-med" />
          <span className="absolute right-10 top-40 w-4 h-4 rounded-full bg-[#D4E4F7] animate-float-slow" />
          <span className="absolute left-16 bottom-24 w-5 h-5 rounded-full bg-[#E2F0CB] animate-float-slow" />
          <span className="absolute right-20 bottom-32 w-2.5 h-2.5 rounded-full bg-[#F5C5DD] animate-float-med" />
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-[#718096]"
      >
        <span className="font-sans text-xs tracking-[0.25em] uppercase">
          Scroll
        </span>
        <span className="h-10 w-px bg-[#c98a8a]/40" />
      </motion.div>
    </section>
  );
};

export default Hero;

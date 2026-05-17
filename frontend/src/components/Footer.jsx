import React from "react";
import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer
      data-testid="site-footer"
      className="relative py-16 px-6 bg-[#2d3748] text-[#FFFDF7] overflow-hidden"
    >
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <p className="font-script text-3xl sm:text-4xl text-[#F7D4D4] mb-4">
          With love,
        </p>
        <h3 className="font-serif italic text-2xl sm:text-3xl mb-8">
          The Ashik Family
        </h3>
        <div className="h-px w-24 mx-auto bg-[#F7D4D4]/30 mb-8" />
        <p className="font-sans text-xs tracking-[0.3em] uppercase text-[#FFFDF7]/70 flex items-center justify-center gap-2 flex-wrap">
          <span>Hanna's First Birthday</span>
          <Heart className="w-3 h-3 fill-[#F7D4D4] text-[#F7D4D4]" />
          <span>22 · May · 2026</span>
        </p>
      </div>
      <span className="absolute -left-20 -top-20 w-64 h-64 rounded-full bg-[#c98a8a]/20 blur-3xl" />
      <span className="absolute -right-20 -bottom-20 w-72 h-72 rounded-full bg-[#7a9d6a]/10 blur-3xl" />
    </footer>
  );
};

export default Footer;

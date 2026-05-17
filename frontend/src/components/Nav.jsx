import React from "react";
import { motion } from "framer-motion";

const Nav = () => {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.6 }}
      data-testid="top-nav"
      className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 sm:px-10 py-5 backdrop-blur-md bg-[#FFFDF7]/70 border-b border-[#f0d9d9]/50"
    >
      <a
        href="#hero"
        data-testid="nav-brand"
        className="flex items-center gap-2 font-serif italic text-lg text-[#2d3748]"
      >
        <span className="inline-flex w-7 h-7 rounded-full bg-[#F7D4D4] items-center justify-center font-sans font-semibold text-[#7a3b3b] text-xs">
          H
        </span>
        Hanna's First Birthday
      </a>
      <div className="hidden md:flex items-center gap-7 font-sans text-xs tracking-[0.2em] uppercase text-[#4a5568]">
        <a href="#countdown" className="hover:text-[#c98a8a] transition-colors" data-testid="nav-countdown">
          Countdown
        </a>
        <a href="#details" className="hover:text-[#c98a8a] transition-colors" data-testid="nav-details">
          Details
        </a>
        <a href="#venue" className="hover:text-[#c98a8a] transition-colors" data-testid="nav-venue">
          Venue
        </a>
        <a href="#gallery" className="hover:text-[#c98a8a] transition-colors" data-testid="nav-gallery">
          Gallery
        </a>
      </div>
    </motion.nav>
  );
};

export default Nav;

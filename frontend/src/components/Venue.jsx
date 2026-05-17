import React from "react";
import { motion } from "framer-motion";
import { MapPin, ExternalLink } from "lucide-react";

const MAP_LINK = "https://maps.app.goo.gl/gan5mUSHLbCjtqfF9?g_st=iw";
// Embedded Google Maps (search-based since short link expansion isn't possible client-side)
const MAP_EMBED =
  "https://www.google.com/maps?q=Spicy+Kitchen+Marathakara&output=embed";

const Venue = () => {
  return (
    <section
      data-testid="venue-section"
      className="relative py-20 sm:py-28 px-6 bg-[#FDF3E3]/40"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="lg:col-span-5"
        >
          <p className="font-script text-2xl sm:text-3xl text-[#c98a8a] mb-3">
            Find your way to us
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl tracking-tight text-[#2d3748] mb-6 leading-tight">
            Spicy Kitchen
            <br />
            <span className="italic text-[#4a5568]">Marathakara</span>
          </h2>
          <p className="font-sans text-base sm:text-lg text-[#4a5568] leading-relaxed mb-8 max-w-md">
            We've reserved a cozy spot for our little one's biggest day yet.
            Bring nothing but your warmest smiles.
          </p>
          <a
            data-testid="open-map-link"
            href={MAP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-full bg-[#2d3748] text-[#FFFDF7] px-7 py-4 font-sans text-sm tracking-[0.15em] uppercase font-medium transition-all duration-300 hover:bg-[#c98a8a] hover:-translate-y-1"
          >
            <MapPin className="w-4 h-4" />
            Open in Maps
            <ExternalLink className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="lg:col-span-7"
        >
          <div
            data-testid="venue-map-frame"
            className="relative rounded-[2rem] overflow-hidden border border-[#f0d9d9] bg-white shadow-sm"
          >
            <iframe
              title="Spicy Kitchen, Marathakara map"
              src={MAP_EMBED}
              className="w-full h-[360px] sm:h-[460px]"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Venue;

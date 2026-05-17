import React from "react";
import { motion } from "framer-motion";
import { Camera } from "lucide-react";

const GALLERY = [
  {
    url: "https://customer-assets.emergentagent.com/job_birthday-bash-644/artifacts/y6rwbxic_WhatsApp%20Image%202026-05-17%20at%207.06.20%20PM.jpeg",
    caption: "Our little ONE",
    span: "tall",
  },
  {
    url: "https://customer-assets.emergentagent.com/job_birthday-bash-644/artifacts/ciz8be9t_WhatsApp%20Image%202026-05-17%20at%207.06.21%20PM%20%281%29.jpeg",
    caption: "Hug me!",
    span: "short",
  },
  {
    url: "https://customer-assets.emergentagent.com/job_birthday-bash-644/artifacts/ue3rr68y_WhatsApp%20Image%202026-05-17%20at%207.06.21%20PM%20%282%29.jpeg",
    caption: "Best friends",
    span: "short",
  },
  {
    url: "https://customer-assets.emergentagent.com/job_birthday-bash-644/artifacts/vvgk0s3r_WhatsApp%20Image%202026-05-17%20at%207.06.21%20PM.jpeg",
    caption: "One little finger",
    span: "short",
  },
  {
    url: "https://customer-assets.emergentagent.com/job_birthday-bash-644/artifacts/taowt81d_WhatsApp%20Image%202026-05-17%20at%207.06.22%20PM%20%281%29.jpeg",
    caption: "On the move",
    span: "short",
  },
];

const Gallery = () => {
  return (
    <section
      data-testid="gallery-section"
      className="relative py-20 sm:py-28 px-6"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="font-script text-2xl sm:text-3xl text-[#c98a8a] mb-2">
            Little moments
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl tracking-tight text-[#2d3748]">
            A year in pictures
          </h2>
          <p className="mt-4 font-sans text-sm text-[#718096] italic">
            One whole year of giggles & growing up.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-12 gap-4 sm:gap-5">
          {GALLERY.map((g, i) => {
            // Asymmetric grid layout
            const layout =
              i === 0
                ? "col-span-2 sm:col-span-7 sm:row-span-2 h-[360px] sm:h-[640px]"
                : i === 1
                  ? "col-span-1 sm:col-span-5 h-[220px] sm:h-[310px]"
                  : i === 2
                    ? "col-span-1 sm:col-span-5 h-[220px] sm:h-[310px]"
                    : i === 3
                      ? "col-span-2 sm:col-span-6 h-[260px] sm:h-[340px]"
                      : "col-span-2 sm:col-span-6 h-[260px] sm:h-[340px]";
            return (
              <motion.figure
                key={i}
                data-testid={`gallery-item-${i}`}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: "easeOut" }}
                className={`relative overflow-hidden rounded-[2rem] border border-[#f0d9d9] group ${layout}`}
              >
                <img
                  src={g.url}
                  alt={`Hanna — ${g.caption}`}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1400ms] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-90" />
                <figcaption className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-[#FFFDF7]">
                  <span className="font-serif italic text-lg sm:text-xl drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">
                    {g.caption}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 px-3 py-1 font-sans text-[10px] tracking-[0.2em] uppercase">
                    <Camera className="w-3 h-3" /> Hanna
                  </span>
                </figcaption>
              </motion.figure>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Gallery;

import React from "react";
import { motion } from "framer-motion";
import { Camera } from "lucide-react";

const GALLERY = [
  {
    url: "https://static.prod-images.emergentagent.com/jobs/f529754a-54da-408d-9c3b-2d5d41d88072/images/4008a87166652b28cc0120a8b8d999ca3ad8a8eb73938a1bee21b0597915bedd.png",
    caption: "Our little ONE",
    tall: true,
  },
  {
    url: "https://static.prod-images.emergentagent.com/jobs/f529754a-54da-408d-9c3b-2d5d41d88072/images/3fb2b1648b74a3b371770f4bad042a60196b2c780535455be15afdb36735bdb6.png",
    caption: "Sweetest smiles",
  },
  {
    url: "https://static.prod-images.emergentagent.com/jobs/f529754a-54da-408d-9c3b-2d5d41d88072/images/296201b7a317f8be0fbf68150cb3f8fa1d5b6bdadf0a4fe671064b88dc3f2c5f.png",
    caption: "Cuddles & teddies",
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
            More sweet moments to come…
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-5">
          {GALLERY.map((g, i) => (
            <motion.figure
              key={i}
              data-testid={`gallery-item-${i}`}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
              className={`relative overflow-hidden rounded-[2rem] border border-[#f0d9d9] group ${
                i === 0
                  ? "sm:col-span-7 sm:row-span-2"
                  : i === 1
                    ? "sm:col-span-5"
                    : "sm:col-span-5"
              }`}
            >
              <img
                src={g.url}
                alt={g.caption}
                className={`w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105 ${
                  g.tall ? "h-[420px] sm:h-[600px]" : "h-[280px] sm:h-[290px]"
                }`}
              />
              <figcaption className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[#FFFDF7]">
                <span className="font-serif italic text-lg drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
                  {g.caption}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-black/30 backdrop-blur-md px-3 py-1 font-sans text-[10px] tracking-[0.2em] uppercase">
                  <Camera className="w-3 h-3" /> Placeholder
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;

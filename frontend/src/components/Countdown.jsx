import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

// Target: 22 May 2026, 5:00 PM IST = 11:30 UTC
const TARGET = new Date("2026-05-22T11:30:00.000Z").getTime();

const calc = () => {
  const diff = TARGET - Date.now();
  if (diff <= 0) return { d: 0, h: 0, m: 0, s: 0, done: true };
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  return { d, h, m, s, done: false };
};

const Unit = ({ value, label, testid }) => (
  <div
    data-testid={testid}
    className="flex flex-col items-center min-w-[80px] sm:min-w-[110px] px-4 sm:px-6 py-5 rounded-3xl bg-white/70 backdrop-blur-md border border-[#f0d9d9]"
  >
    <span className="font-serif text-4xl sm:text-6xl text-[#2d3748] tabular-nums leading-none">
      {String(value).padStart(2, "0")}
    </span>
    <span className="mt-2 font-sans text-[10px] sm:text-xs tracking-[0.25em] uppercase text-[#718096]">
      {label}
    </span>
  </div>
);

const Countdown = () => {
  const [t, setT] = useState(calc());

  useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      data-testid="countdown-section"
      className="relative py-20 sm:py-28 px-6 bg-gradient-to-b from-[#FFFDF7] to-[#FDF3E3]/40"
    >
      <div className="max-w-5xl mx-auto text-center">
        <p className="font-script text-2xl sm:text-3xl text-[#c98a8a] mb-3">
          The countdown to her big day
        </p>
        <h2 className="font-serif text-3xl sm:text-5xl text-[#2d3748] tracking-tight mb-2">
          Friday, 22 May 2026
        </h2>
        <p className="font-sans text-sm text-[#718096] tracking-wider mb-12">
          5:00 PM &nbsp;·&nbsp; Spicy Kitchen, Marathakara
        </p>

        {t.done ? (
          <motion.div
            data-testid="countdown-done"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="font-serif italic text-2xl sm:text-4xl text-[#c98a8a]"
          >
            It's Hanna's birthday today! 🎂
          </motion.div>
        ) : (
          <div className="flex flex-wrap justify-center gap-3 sm:gap-5">
            <Unit value={t.d} label="Days" testid="cd-days" />
            <Unit value={t.h} label="Hours" testid="cd-hours" />
            <Unit value={t.m} label="Minutes" testid="cd-minutes" />
            <Unit value={t.s} label="Seconds" testid="cd-seconds" />
          </div>
        )}
      </div>
    </section>
  );
};

export default Countdown;

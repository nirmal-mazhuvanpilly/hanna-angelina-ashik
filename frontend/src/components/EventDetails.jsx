import React from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, Cake, CalendarPlus } from "lucide-react";
import { downloadICS } from "../lib/calendar";
import { celebrateCenter } from "../lib/confetti";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.05 * i, duration: 0.6, ease: "easeOut" },
  }),
};

const EventDetails = () => {
  const handleAddToCalendar = () => {
    celebrateCenter();
    downloadICS();
  };

  return (
    <section
      data-testid="event-details-section"
      className="relative py-20 sm:py-28 px-6"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="font-script text-2xl sm:text-3xl text-[#c98a8a] mb-2">
            Join us for
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl tracking-tight text-[#2d3748]">
            A day full of cake & cuddles
          </h2>
        </div>

        {/* Asymmetric bento */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-5 sm:gap-6">
          {/* Date card (wide) */}
          <motion.div
            data-testid="event-date-card"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            custom={0}
            className="md:col-span-4 rounded-[2rem] bg-[#FDF3E3] border border-[#f0e3c8] p-8 sm:p-10 relative overflow-hidden"
          >
            <Calendar className="w-7 h-7 text-[#c98a8a] mb-6" />
            <p className="font-sans text-xs tracking-[0.25em] uppercase text-[#718096] mb-3">
              The Date
            </p>
            <p className="font-serif text-5xl sm:text-7xl text-[#2d3748] leading-none tracking-tight">
              22<span className="italic font-medium text-[#c98a8a]">·</span>05
              <span className="italic font-medium text-[#c98a8a]">·</span>26
            </p>
            <p className="mt-4 font-serif italic text-xl text-[#4a5568]">
              Friday — a lovely May evening
            </p>
            <span className="absolute -right-6 -bottom-6 w-32 h-32 rounded-full bg-[#F7D4D4]/50 blur-2xl" />
          </motion.div>

          {/* Cake cutting */}
          <motion.div
            data-testid="event-cake-card"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            custom={1}
            className="md:col-span-2 rounded-[2rem] bg-[#F7D4D4]/70 border border-[#f3c1c1] p-8 flex flex-col items-start justify-between min-h-[220px]"
          >
            <Cake className="w-7 h-7 text-[#7a3b3b]" />
            <div>
              <p className="font-sans text-xs tracking-[0.25em] uppercase text-[#7a3b3b]/80 mb-2">
                Cake Cutting
              </p>
              <p className="font-serif text-5xl text-[#2d3748] leading-none">
                6:00 <span className="text-2xl font-sans">PM</span>
              </p>
            </div>
          </motion.div>

          {/* Time card */}
          <motion.div
            data-testid="event-time-card"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            custom={2}
            className="md:col-span-2 rounded-[2rem] bg-[#E8F0E4] border border-[#cfe0c5] p-8 flex flex-col items-start justify-between min-h-[200px]"
          >
            <Clock className="w-7 h-7 text-[#4f6f3f]" />
            <div>
              <p className="font-sans text-xs tracking-[0.25em] uppercase text-[#4f6f3f] mb-2">
                Function Time
              </p>
              <p className="font-serif text-3xl sm:text-4xl text-[#2d3748] leading-tight">
                5:00 PM
                <span className="block font-script text-2xl text-[#4f6f3f] my-1">
                  to
                </span>
                9:00 PM
              </p>
            </div>
          </motion.div>

          {/* CTA wide card */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            custom={3}
            className="md:col-span-4 rounded-[2rem] bg-[#2d3748] text-[#FFFDF7] p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative overflow-hidden"
          >
            <div>
              <p className="font-script text-2xl text-[#F7D4D4] mb-1">
                Save the date
              </p>
              <p className="font-serif text-2xl sm:text-3xl leading-snug">
                Add Hanna's first birthday to your calendar so you don't miss
                a single giggle.
              </p>
            </div>
            <button
              data-testid="add-to-calendar-button"
              onClick={handleAddToCalendar}
              className="group inline-flex items-center gap-3 rounded-full bg-[#F7D4D4] text-[#2d3748] px-7 py-4 font-sans text-sm tracking-[0.15em] uppercase font-medium transition-all duration-300 hover:bg-[#FFFDF7] hover:-translate-y-1 shadow-sm"
            >
              <CalendarPlus className="w-4 h-4 transition-transform group-hover:rotate-6" />
              Add to Calendar
            </button>
            <span className="absolute -left-12 -bottom-12 w-44 h-44 rounded-full bg-[#c98a8a]/30 blur-3xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default EventDetails;

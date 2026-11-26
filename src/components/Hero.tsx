"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { PixieDust } from "./PixieDust";
import { CartoonOrnaments } from "./CartoonOrnaments";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-end overflow-hidden pb-20 pt-28 md:items-center md:pb-28 md:pt-24"
    >
      <Image
        src="/art/hero-kingdom.png"
        alt=""
        fill
        priority
        className="object-cover object-[center_35%]"
        sizes="100vw"
      />

      <div className="absolute inset-0 bg-gradient-to-l from-night/85 via-night/55 to-night/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-night via-transparent to-night/40" />
      <PixieDust count={48} />
      <CartoonOrnaments />

      {/* Soft floating light orbs */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-[55%] top-[30%] h-40 w-40 rounded-full bg-gold/15 blur-3xl"
        animate={{ scale: [1, 1.25, 1], opacity: [0.35, 0.6, 0.35] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-[70%] top-[55%] h-32 w-32 rounded-full bg-coral/20 blur-3xl"
        animate={{ scale: [1.1, 0.9, 1.1], opacity: [0.25, 0.5, 0.25] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5">
        {/* Physical left shift (works regardless of RTL) */}
        <div className="max-w-2xl -translate-x-8 sm:-translate-x-14 md:-translate-x-24 lg:-translate-x-36 xl:-translate-x-44">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.65 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/35 bg-night/40 px-4 py-2 backdrop-blur-md"
          >
            <motion.span
              className="text-gold"
              animate={{ rotate: [0, 20, 0], scale: [1, 1.2, 1] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            >
              ✦
            </motion.span>
            <span className="font-accent text-xs uppercase tracking-[0.28em] text-cream/90 md:text-sm">
              Disney · Pixar · Dubbing
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22, duration: 0.7 }}
            className="mb-3 font-accent text-base tracking-[0.12em] text-gold"
          >
            מדבבת · יוצרת דמויות בקול
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.32, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-7xl leading-[0.9] text-cream story-outline sm:text-8xl md:text-[8.75rem]"
          >
            <span className="gold-shimmer">נעמה</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.75 }}
            className="mt-2 font-display text-2xl text-cream/80 md:text-3xl"
          >
            בן יוסף
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.62, duration: 0.75 }}
            className="mt-6 max-w-lg text-xl leading-relaxed text-cream/85 md:text-2xl"
          >
            קול שמעיר נסיכות, גיבורות ושובבות לחיים —
            מעולמות דיסני ופיקסאר.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.7 }}
            className="mt-10 -translate-x-8 md:-translate-x-16 lg:-translate-x-24"
          >
            <a
              href="#demos"
              className="group relative inline-flex items-center gap-3 rounded-full bg-gold px-7 py-3.5 text-lg font-medium text-night shadow-lantern transition hover:scale-[1.03]"
            >
              <span className="relative grid h-8 w-8 place-items-center rounded-full bg-night/10">
                <span className="pointer-events-none absolute inset-0 animate-pulse-ring rounded-full bg-night/20" />
                ▶
              </span>
              צפו בקטעי הדיבוב
            </a>
          </motion.div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-black/40" />
    </section>
  );
}

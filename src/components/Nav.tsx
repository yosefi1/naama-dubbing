"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const links = [
  { href: "#demos", label: "דיבוב" },
  { href: "#about", label: "אודות" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-cream/10 bg-night/85 py-3 shadow-soft backdrop-blur-xl"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5">
        <a href="#top" className="group flex items-center gap-2.5">
          <span className="grid h-10 w-10 place-items-center rounded-full border border-gold/45 bg-gradient-to-br from-gold/30 to-coral/20 text-gold shadow-lantern transition group-hover:scale-105">
            ✦
          </span>
          <span className="font-display text-3xl tracking-wide text-cream">נעמה</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-accent text-base tracking-[0.08em] text-cream/75 transition hover:text-gold"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="rounded-full border border-gold/50 bg-gold/15 px-4 py-2 font-accent text-sm tracking-[0.12em] text-gold transition hover:bg-gold hover:text-night md:text-base"
        >
          בואו נדבר
        </a>
      </div>
    </motion.header>
  );
}

"use client";

import { motion } from "framer-motion";

/** Clean SVG ornaments — no raster squares. Animation-studio vibe, not licensed IP. */
export function CartoonOrnaments() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute -left-4 top-[16%] hidden md:block"
        animate={{ y: [0, -18, 0], x: [0, 8, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <Balloon />
      </motion.div>

      <motion.div
        className="absolute right-[3%] top-[18%] hidden lg:block"
        animate={{ y: [0, 14, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <MagicWand />
      </motion.div>

      {/* Floating lanterns instead of square-backed mascot */}
      <motion.div
        className="absolute bottom-[18%] left-[7%] hidden md:block"
        animate={{ y: [0, -20, 0], x: [0, 6, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <GlowLantern size={72} />
      </motion.div>
      <motion.div
        className="absolute bottom-[30%] left-[16%] hidden lg:block"
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
      >
        <GlowLantern size={44} dim />
      </motion.div>

      <motion.div
        className="absolute bottom-[18%] -right-6 hidden opacity-50 2xl:block"
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      >
        <FilmReelGold />
      </motion.div>

      <motion.div
        className="absolute left-[18%] top-[38%] hidden md:block"
        animate={{ y: [0, -22, 0], x: [0, 16, 0], rotate: [0, 12, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        <Butterfly />
      </motion.div>

      <motion.div
        className="absolute right-[22%] top-[42%] hidden lg:block"
        animate={{ y: [0, 18, 0], x: [0, -14, 0], rotate: [0, -8, 0] }}
        transition={{ duration: 7.2, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
      >
        <Butterfly color="#5eb3a8" />
      </motion.div>

      <motion.div
        className="absolute left-[42%] top-[14%] hidden md:block"
        animate={{ y: [0, -10, 0], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <MusicNote />
      </motion.div>

      <motion.div
        className="absolute right-[38%] top-[20%] hidden lg:block"
        animate={{ y: [0, -14, 0], opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <MusicNote color="#ff9a8b" />
      </motion.div>

      <motion.div
        className="absolute right-[12%] bottom-[18%] hidden md:block"
        animate={{ y: [0, -12, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <CastleSpark />
      </motion.div>

      {[0, 1, 2, 3, 4].map((i) => (
        <motion.span
          key={i}
          className="absolute hidden h-2 w-2 rounded-full bg-gold md:block"
          style={{
            top: `${20 + i * 10}%`,
            right: `${12 + i * 7}%`,
            boxShadow: "0 0 12px rgba(240,208,120,0.9)",
          }}
          animate={{ y: [0, -30, 0], opacity: [0.2, 1, 0.2], scale: [0.8, 1.3, 0.8] }}
          transition={{
            duration: 3.5 + i * 0.35,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.4,
          }}
        />
      ))}
    </div>
  );
}

function GlowLantern({ size = 64, dim = false }: { size?: number; dim?: boolean }) {
  const gradId = dim ? "lanternBodyDim" : "lanternBodyMain";
  return (
    <svg width={size} height={size * 1.35} viewBox="0 0 64 86" fill="none">
      <ellipse
        cx="32"
        cy="78"
        rx="14"
        ry="4"
        fill="#f0d078"
        opacity={dim ? 0.15 : 0.28}
      />
      <path d="M32 8 V16" stroke="#f0d078" strokeWidth="2" strokeLinecap="round" />
      <path d="M24 16 H40" stroke="#e8b84a" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M20 20 H44 L42 58 C42 64 37 68 32 68 C27 68 22 64 22 58 L20 20 Z"
        fill={`url(#${gradId})`}
        opacity={dim ? 0.75 : 1}
      />
      <path d="M24 28 H40" stroke="#fff6eb" strokeWidth="1.5" opacity="0.45" />
      <path d="M25 40 H39" stroke="#fff6eb" strokeWidth="1.5" opacity="0.35" />
      <circle cx="32" cy="44" r="6" fill="#fff6eb" opacity={dim ? 0.35 : 0.55} />
      <defs>
        <linearGradient id={gradId} x1="20" y1="20" x2="44" y2="68">
          <stop stopColor="#f0d078" />
          <stop offset="1" stopColor="#e07a5f" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function CastleSpark() {
  return (
    <svg width="70" height="70" viewBox="0 0 70 70" fill="none" className="opacity-80">
      <path
        d="M12 58 V34 H20 V24 H28 V34 H36 V20 H44 V34 H52 V58 Z"
        fill="#f0d078"
        opacity="0.55"
      />
      <path d="M20 24 L24 14 L28 24" fill="#fff6eb" opacity="0.8" />
      <path d="M36 20 L40 8 L44 20" fill="#fff6eb" opacity="0.9" />
      <path d="M44 34 L48 22 L52 34" fill="#fff6eb" opacity="0.75" />
      <circle cx="58" cy="14" r="3" fill="#f0d078" />
    </svg>
  );
}

function Balloon() {
  return (
    <svg width="72" height="110" viewBox="0 0 72 110" fill="none">
      <ellipse cx="36" cy="38" rx="28" ry="34" fill="url(#balloonGrad)" />
      <path d="M36 72 L36 104" stroke="#f0d078" strokeWidth="2" strokeDasharray="3 4" />
      <path d="M28 68 Q36 74 44 68" fill="#e07a5f" />
      <defs>
        <linearGradient id="balloonGrad" x1="12" y1="8" x2="58" y2="68">
          <stop stopColor="#ff9a8b" />
          <stop offset="1" stopColor="#e07a5f" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function MagicWand() {
  return (
    <svg width="90" height="90" viewBox="0 0 90 90" fill="none">
      <path d="M18 72 L62 28" stroke="#f0d078" strokeWidth="4" strokeLinecap="round" />
      <path
        d="M62 18 L65 26 L74 28 L65 31 L62 40 L58 31 L49 28 L58 26 Z"
        fill="#fff6eb"
        stroke="#f0d078"
        strokeWidth="1.5"
      />
      <circle cx="28" cy="58" r="3" fill="#5eb3a8" opacity="0.8" />
      <circle cx="42" cy="46" r="2.5" fill="#ff7a9c" opacity="0.8" />
    </svg>
  );
}

function Butterfly({ color = "#f0d078" }: { color?: string }) {
  return (
    <svg width="56" height="48" viewBox="0 0 56 48" fill="none">
      <ellipse cx="18" cy="22" rx="14" ry="16" fill={color} opacity="0.85" />
      <ellipse cx="38" cy="22" rx="14" ry="16" fill={color} opacity="0.7" />
      <ellipse cx="18" cy="28" rx="9" ry="10" fill="#fff6eb" opacity="0.35" />
      <ellipse cx="38" cy="28" rx="9" ry="10" fill="#fff6eb" opacity="0.35" />
      <rect x="26" y="14" width="4" height="22" rx="2" fill="#122033" opacity="0.75" />
      <circle cx="28" cy="14" r="2.5" fill="#122033" opacity="0.75" />
    </svg>
  );
}

function MusicNote({ color = "#f0d078" }: { color?: string }) {
  return (
    <svg width="36" height="48" viewBox="0 0 36 48" fill="none">
      <path d="M14 8 V30" stroke={color} strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="10" cy="32" rx="7" ry="5" fill={color} />
      <path
        d="M14 8 L28 4 V18"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <ellipse cx="24" cy="20" rx="7" ry="5" fill={color} opacity="0.9" />
    </svg>
  );
}

function FilmReelGold() {
  return (
    <svg width="88" height="88" viewBox="0 0 88 88" fill="none" className="opacity-70">
      <circle cx="44" cy="44" r="36" stroke="#f0d078" strokeWidth="4" />
      <circle cx="44" cy="44" r="12" stroke="#f0d078" strokeWidth="3" />
      <circle cx="44" cy="20" r="6" fill="#f0d078" />
      <circle cx="44" cy="68" r="6" fill="#f0d078" />
      <circle cx="20" cy="44" r="6" fill="#f0d078" />
      <circle cx="68" cy="44" r="6" fill="#f0d078" />
    </svg>
  );
}

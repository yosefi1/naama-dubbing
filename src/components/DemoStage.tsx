"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { demos } from "@/data/demos";
import { PixieDust } from "./PixieDust";

const themes: Record<
  string,
  { overlay: string; glow: string; particle: string; label: string }
> = {
  maleficent: {
    overlay: "from-[#1a0a28]/85 via-[#3a1850]/55 to-[#5a2060]/60",
    glow: "rgba(183,148,246,0.35)",
    particle: "#d8b4fe",
    label: "הקללה",
  },
  "mother-gothel": {
    overlay: "from-[#2a1018]/85 via-[#5a2830]/50 to-[#8b4a3c]/55",
    glow: "rgba(196,92,72,0.35)",
    particle: "#f4c4b8",
    label: "המגדל",
  },
  atlantis: {
    overlay: "from-[#042a32]/85 via-[#0d4a52]/55 to-[#1a6b6a]/60",
    glow: "rgba(94,179,168,0.35)",
    particle: "#7fd4c8",
    label: "האימפריה האבודה",
  },
  "owl-house": {
    overlay: "from-[#2a1840]/80 via-[#4a2a28]/50 to-[#8b5a20]/55",
    glow: "rgba(240,160,96,0.35)",
    particle: "#f0d078",
    label: "האיים הרותחים",
  },
  "olaf-anna": {
    overlay: "from-[#0a2740]/85 via-[#123a5c]/55 to-[#1a4a6e]/70",
    glow: "rgba(158,201,232,0.35)",
    particle: "#cfe8ff",
    label: "ארנדל",
  },
  cuphead: {
    overlay: "from-[#4a1530]/80 via-[#7a2a45]/50 to-[#c45c68]/55",
    glow: "rgba(224,122,95,0.35)",
    particle: "#ffb3c7",
    label: "האי של הדיו",
  },
  elsa: {
    overlay: "from-[#0a2740]/85 via-[#123a5c]/55 to-[#1a4a6e]/70",
    glow: "rgba(158,201,232,0.35)",
    particle: "#cfe8ff",
    label: "ארמון הקרח",
  },
  vanellope: {
    overlay: "from-[#4a1530]/80 via-[#7a2a45]/50 to-[#c45c68]/55",
    glow: "rgba(255,122,156,0.35)",
    particle: "#ffb3c7",
    label: "מסלול הממתקים",
  },
  "ariel-song": {
    overlay: "from-[#042a32]/85 via-[#0d4a52]/55 to-[#1a6b6a]/60",
    glow: "rgba(94,179,168,0.35)",
    particle: "#7fd4c8",
    label: "ממלכת הגלים",
  },
  rapunzel: {
    overlay: "from-[#2a1840]/85 via-[#4a2a28]/50 to-[#8b5a20]/55",
    glow: "rgba(240,208,120,0.4)",
    particle: "#f0d078",
    label: "מגדל הפנסים",
  },
};

export function DemoStage() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [bgsReady, setBgsReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const demo = demos[index];
  const theme = themes[demo.id] ?? themes.elsa;

  // Preload carousel backgrounds + clip posters so frames never flash blank
  useEffect(() => {
    let cancelled = false;
    const loaders = demos.flatMap((item) =>
      [item.bgSrc, item.clipPoster].map(
        (src) =>
          new Promise<void>((resolve) => {
            const img = new window.Image();
            img.onload = () => resolve();
            img.onerror = () => resolve();
            img.src = src;
          }),
      ),
    );
    Promise.all(loaders).then(() => {
      if (!cancelled) setBgsReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const go = useCallback(
    (dir: -1 | 1) => {
      setPlaying(false);
      videoRef.current?.pause();
      setIndex((prev) => (prev + dir + demos.length) % demos.length);
    },
    [],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") go(1);
      if (e.key === "ArrowRight") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    video.currentTime = 0;
    setPlaying(false);
  }, [index]);

  const togglePlay = async () => {
    const video = videoRef.current;
    if (!video) return;
    if (!video.paused) {
      video.pause();
      setPlaying(false);
      return;
    }
    try {
      await video.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  };

  return (
    <section
      id="demos"
      className="relative flex min-h-[100svh] items-center overflow-hidden py-20"
    >
      {/* Keep every background mounted — only fade opacity. Avoids reload lag. */}
      {demos.map((item) => {
        const itemTheme = themes[item.id] ?? themes.elsa;
        const active = item.id === demo.id;
        return (
          <div
            key={item.id + "-bg"}
            className={`absolute inset-0 transition-opacity duration-500 ease-out ${
              active ? "opacity-100" : "opacity-0"
            }`}
            aria-hidden={!active}
          >
            <Image
              src={item.bgSrc}
              alt=""
              fill
              priority={item.id === demos[0].id}
              loading={item.id === demos[0].id ? "eager" : "eager"}
              className="object-cover object-center"
              sizes="100vw"
              quality={75}
            />
            <div
              className={`absolute inset-0 bg-gradient-to-b ${itemTheme.overlay}`}
            />
            <div
              className="absolute inset-0"
              style={{
                background: `radial-gradient(ellipse at 50% 40%, ${itemTheme.glow}, transparent 55%)`,
              }}
            />
          </div>
        );
      })}
      {!bgsReady && (
        <div className="pointer-events-none absolute inset-0 bg-night/20" aria-hidden />
      )}

      <PixieDust count={22} className="opacity-70" />

      {/* Side arrows */}
      <button
        type="button"
        onClick={() => go(-1)}
        aria-label="הקטע הקודם"
        className="absolute right-3 top-1/2 z-20 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-cream/30 bg-night/40 text-2xl text-cream backdrop-blur-md transition hover:border-gold hover:bg-night/60 hover:text-gold md:right-8 md:h-14 md:w-14"
      >
        ›
      </button>
      <button
        type="button"
        onClick={() => go(1)}
        aria-label="הקטע הבא"
        className="absolute left-3 top-1/2 z-20 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-cream/30 bg-night/40 text-2xl text-cream backdrop-blur-md transition hover:border-gold hover:bg-night/60 hover:text-gold md:left-8 md:h-14 md:w-14"
      >
        ‹
      </button>

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={demo.id + "-stage"}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.98 }}
            transition={{ duration: 0.5 }}
            className="relative w-full"
          >
            <div className="mb-6 text-center md:mb-8">
              <p
                className="font-accent text-sm uppercase tracking-[0.35em]"
                style={{ color: demo.accent }}
              >
                {theme.label}
              </p>
              <h2 className="mt-2 font-display text-5xl text-cream md:text-6xl">
                {demo.title}
              </h2>
              <p className="mt-2 text-lg text-cream/70">
                {demo.character} — {demo.project}
              </p>
            </div>

            <div
              className="relative overflow-hidden rounded-[1.75rem] border border-cream/20 md:rounded-[2rem]"
              style={{
                boxShadow: `0 30px 80px rgba(0,0,0,0.45), 0 0 60px ${theme.glow}`,
              }}
            >
              <div className="relative aspect-video bg-night">
                <video
                  ref={videoRef}
                  key={demo.videoSrc}
                  src={demo.videoSrc}
                  poster={demo.clipPoster}
                  className="h-full w-full object-cover"
                  playsInline
                  preload="auto"
                  controls={playing}
                  onPlay={() => setPlaying(true)}
                  onPause={() => setPlaying(false)}
                  onEnded={() => setPlaying(false)}
                />

                {/* Explicit frame overlay — video poster alone can flash blank (esp. Elsa) */}
                {!playing && (
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={`נגן את ${demo.title}`}
                    className="absolute inset-0 grid place-items-center"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={demo.clipPoster}
                      alt=""
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-night/70 via-night/25 to-transparent" />
                    <span
                      className="relative z-10 grid h-16 w-16 place-items-center rounded-full text-2xl text-night shadow-lantern transition hover:scale-110 md:h-20 md:w-20"
                      style={{ backgroundColor: demo.accent }}
                    >
                      <span
                        className="absolute inset-0 animate-pulse-ring rounded-full opacity-50"
                        style={{ backgroundColor: demo.accent }}
                      />
                      <span className="relative ps-1">▶</span>
                    </span>
                  </button>
                )}
              </div>
            </div>

            <p className="mx-auto mt-5 max-w-xl text-center text-base leading-relaxed text-cream/75 md:text-lg">
              {demo.description}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Dots */}
        <div className="mt-8 flex items-center gap-2">
          {demos.map((item, i) => (
            <button
              key={item.id}
              type="button"
              aria-label={item.title}
              onClick={() => {
                setPlaying(false);
                setIndex(i);
              }}
              className={`h-2.5 rounded-full transition-all ${
                i === index ? "w-8 bg-gold" : "w-2.5 bg-cream/35 hover:bg-cream/60"
              }`}
            />
          ))}
        </div>

        <DemoThumbStrip
          activeId={demo.id}
          onSelect={(i) => {
            setPlaying(false);
            setIndex(i);
          }}
        />
      </div>
    </section>
  );
}

function DemoThumbStrip({
  activeId,
  onSelect,
}: {
  activeId: string;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="mt-8 flex w-full max-w-3xl gap-3 overflow-x-auto pb-1">
      {demos.map((item, i) => (
        <button
          key={item.id}
          type="button"
          onClick={() => onSelect(i)}
          className={`relative h-16 w-28 shrink-0 overflow-hidden rounded-xl border transition md:h-20 md:w-36 ${
            item.id === activeId
              ? "border-gold shadow-lantern"
              : "border-cream/20 opacity-70 hover:opacity-100"
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.clipPoster}
            alt={item.title}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <span className="absolute inset-x-0 bottom-0 bg-night/70 px-1 py-1 text-center text-xs text-cream md:text-sm">
            {item.title}
          </span>
        </button>
      ))}
    </div>
  );
}

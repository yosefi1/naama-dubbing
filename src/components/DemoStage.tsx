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
  const [loading, setLoading] = useState(false);
  const [bgsReady, setBgsReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const demo = demos[index];
  const theme = themes[demo.id] ?? themes.elsa;
  const isFirst = index === 0;
  const isLast = index === demos.length - 1;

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

  const go = useCallback((dir: -1 | 1) => {
    setPlaying(false);
    setLoading(false);
    videoRef.current?.pause();
    setIndex((prev) => {
      const next = prev + dir;
      if (next < 0 || next >= demos.length) return prev;
      return next;
    });
  }, []);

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
    video.removeAttribute("src");
    video.load();
    video.src = demo.videoSrc;
    video.load();
    setPlaying(false);
    setLoading(false);
  }, [index, demo.videoSrc]);

  // Warm the next clip in the background (metadata only)
  useEffect(() => {
    const next = demos[index + 1];
    if (!next) return;
    const link = document.createElement("link");
    link.rel = "prefetch";
    link.as = "video";
    link.href = next.videoSrc;
    document.head.appendChild(link);
    return () => {
      link.remove();
    };
  }, [index]);

  const togglePlay = async () => {
    const video = videoRef.current;
    if (!video) return;

    if (!video.paused) {
      video.pause();
      setPlaying(false);
      return;
    }

    setLoading(true);
    try {
      if (video.readyState < 2) {
        await new Promise<void>((resolve, reject) => {
          const onReady = () => {
            cleanup();
            resolve();
          };
          const onError = () => {
            cleanup();
            reject(new Error("video load failed"));
          };
          const cleanup = () => {
            video.removeEventListener("canplay", onReady);
            video.removeEventListener("loadeddata", onReady);
            video.removeEventListener("error", onError);
          };
          video.addEventListener("canplay", onReady);
          video.addEventListener("loadeddata", onReady);
          video.addEventListener("error", onError);
          video.load();
        });
      }
      await video.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="demos"
      className="relative flex min-h-[100svh] items-center overflow-hidden py-20"
    >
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
              loading="eager"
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

      <button
        type="button"
        onClick={() => go(-1)}
        disabled={isFirst}
        aria-label="הקטע הקודם"
        className={`absolute right-3 top-1/2 z-20 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border text-2xl backdrop-blur-md transition md:right-8 md:h-14 md:w-14 ${
          isFirst
            ? "cursor-not-allowed border-cream/10 bg-night/20 text-cream/25"
            : "border-cream/30 bg-night/40 text-cream hover:border-gold hover:bg-night/60 hover:text-gold"
        }`}
      >
        ›
      </button>
      <button
        type="button"
        onClick={() => go(1)}
        disabled={isLast}
        aria-label="הקטע הבא"
        className={`absolute left-3 top-1/2 z-20 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border text-2xl backdrop-blur-md transition md:left-8 md:h-14 md:w-14 ${
          isLast
            ? "cursor-not-allowed border-cream/10 bg-night/20 text-cream/25"
            : "border-cream/30 bg-night/40 text-cream hover:border-gold hover:bg-night/60 hover:text-gold"
        }`}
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
            transition={{ duration: 0.45 }}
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
              <p className="mt-3 font-accent text-sm text-cream/45">
                {index + 1} / {demos.length}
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
                  className="h-full w-full object-cover"
                  playsInline
                  preload="metadata"
                  controls={playing}
                  onWaiting={() => setLoading(true)}
                  onPlaying={() => {
                    setLoading(false);
                    setPlaying(true);
                  }}
                  onPlay={() => setPlaying(true)}
                  onPause={() => setPlaying(false)}
                  onEnded={() => setPlaying(false)}
                />

                {(!playing || loading) && (
                  <button
                    type="button"
                    onClick={togglePlay}
                    disabled={loading}
                    aria-label={loading ? "טוען..." : `נגן את ${demo.title}`}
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
                      className="relative z-10 grid h-16 w-16 place-items-center rounded-full text-2xl text-night shadow-lantern md:h-20 md:w-20"
                      style={{ backgroundColor: demo.accent }}
                    >
                      {loading ? (
                        <span className="h-7 w-7 animate-spin rounded-full border-2 border-night/30 border-t-night" />
                      ) : (
                        <>
                          <span
                            className="absolute inset-0 animate-pulse-ring rounded-full opacity-50"
                            style={{ backgroundColor: demo.accent }}
                          />
                          <span className="relative ps-1">▶</span>
                        </>
                      )}
                    </span>
                    {loading && (
                      <span className="absolute bottom-5 z-10 rounded-full bg-night/60 px-4 py-1.5 text-sm text-cream backdrop-blur-sm">
                        טוען את הקטע...
                      </span>
                    )}
                  </button>
                )}
              </div>
            </div>

            <p className="mx-auto mt-5 max-w-xl text-center text-base leading-relaxed text-cream/75 md:text-lg">
              {demo.description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

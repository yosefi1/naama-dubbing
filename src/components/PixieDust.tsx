"use client";

import { useMemo } from "react";

type Props = {
  count?: number;
  className?: string;
};

export function PixieDust({ count = 28, className = "" }: Props) {
  const sparks = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        top: `${(i * 37) % 100}%`,
        left: `${(i * 53) % 100}%`,
        size: 2 + (i % 4),
        delay: `${(i % 10) * 0.35}s`,
        duration: `${2.8 + (i % 5) * 0.4}s`,
      })),
    [count],
  );

  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {sparks.map((spark) => (
        <span
          key={spark.id}
          className="absolute rounded-full bg-gold"
          style={{
            top: spark.top,
            left: spark.left,
            width: spark.size,
            height: spark.size,
            animation: `twinkle ${spark.duration} ease-in-out infinite`,
            animationDelay: spark.delay,
            boxShadow: "0 0 12px rgba(240,208,120,0.9)",
          }}
        />
      ))}
    </div>
  );
}

"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const traits = [
  { label: "חם ומזמין", detail: "קול שמחבק את הדמות", icon: "❀" },
  { label: "גמיש", detail: "מנסיכה ועד שובבות מתוקה", icon: "✦" },
  { label: "מדויק", detail: "טיימינג של אנימציה וסנכרון", icon: "♪" },
  { label: "קסום", detail: "עולמות דיסני, פיקסאר וילדים", icon: "✧" },
];

export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-[#fff8f1] py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-accent text-sm uppercase tracking-[0.3em] text-horizon">
            The Story
          </p>
          <h2 className="mt-3 font-display text-5xl text-ink md:text-6xl">
            היי, אני נעמה בן יוסף
          </h2>
          <p className="mt-6 text-xl leading-relaxed text-ink/70">
            התחלתי מסע בעולם הדיבוב — לתת קול לדמויות שגדלתי עליהן:
            אלזה, רפונזל, ונלופי ואריאל. אני מחפשת את הרגע שבו הדמות נושמת —
            צחוק קטן, שבר בקול, לחישה שממלאת את החדר.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-ink/65">
            האתר הזה הוא במה לקול שלי: קטעים באיכות מלאה, והזמנה לשתף פעולה
            על סרטים מצוירים ודמויות חדשות.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3">
            {traits.map((trait) => (
              <div
                key={trait.label}
                className="rounded-2xl border border-ink/5 bg-white/90 p-4 shadow-sm"
              >
                <span className="text-lg text-horizon">{trait.icon}</span>
                <p className="mt-1 font-display text-2xl text-ink">{trait.label}</p>
                <p className="mt-1 text-base text-ink/55">{trait.detail}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[2.25rem] shadow-reel"
        >
          <Image
            src="/art/hero-kingdom.png"
            alt="עולם קסום מקורי של נעמה"
            width={900}
            height={1100}
            className="aspect-[4/5] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/20 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-8">
            <p className="font-accent text-sm tracking-[0.28em] text-gold">
              STUDIO READY
            </p>
            <p className="mt-3 font-display text-4xl text-cream">
              בואו ניצור
              <br />
              דמות חדשה
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

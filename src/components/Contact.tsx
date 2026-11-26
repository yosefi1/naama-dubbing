"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const message = String(data.get("message") || "");

    const subject = encodeURIComponent(`פנייה מהאתר — ${name}`);
    const body = encodeURIComponent(
      `שם: ${name}\nאימייל: ${email}\n\n${message}`,
    );

    window.location.href = `mailto:hello@naama.voice?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-[#0a1624] py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <Image
          src="/art/hero-kingdom.png"
          alt=""
          fill
          className="object-cover blur-sm"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-night/80" />
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-accent text-sm uppercase tracking-[0.3em] text-gold">
            Let&apos;s Collaborate
          </p>
          <h2 className="mt-3 font-display text-5xl text-cream md:text-6xl">
            מוכנים להקליט?
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-cream/65">
            לדיבוב, אודישנים, טריילרים או דמויות חדשות — שלחו הודעה
            ונחזור עם לוח זמנים וסטודיו.
          </p>

          <ul className="mt-8 space-y-3 text-base text-cream/70">
            <li className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-gold" />
              דיבוב אנימציה וסדרות ילדים
            </li>
            <li className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-seafoam" />
              קריינות טריילרים ופרומואים
            </li>
            <li className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-coral" />
              דמואים מותאמים לאודישן
            </li>
          </ul>
        </motion.div>

        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="rounded-[2rem] border border-cream/15 bg-cream/95 p-6 shadow-reel backdrop-blur-sm md:p-8"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-base text-ink/70">
              שם
              <input
                required
                name="name"
                className="mt-2 w-full rounded-2xl border border-ink/10 bg-white px-4 py-3.5 text-base outline-none transition focus:border-gold"
                placeholder="השם שלך"
              />
            </label>
            <label className="block text-base text-ink/70">
              אימייל
              <input
                required
                type="email"
                name="email"
                className="mt-2 w-full rounded-2xl border border-ink/10 bg-white px-4 py-3.5 text-base outline-none transition focus:border-gold"
                placeholder="name@email.com"
                dir="ltr"
              />
            </label>
          </div>

          <label className="mt-4 block text-base text-ink/70">
            הודעה
            <textarea
              required
              name="message"
              rows={5}
              className="mt-2 w-full resize-none rounded-2xl border border-ink/10 bg-white px-4 py-3.5 text-base outline-none transition focus:border-gold"
              placeholder="ספרו על הפרויקט, הדמות, או התאריך..."
            />
          </label>

          <button
            type="submit"
            className="mt-6 w-full rounded-full bg-ink py-4 text-lg font-medium text-cream transition hover:bg-deep"
          >
            {sent ? "נפתח מייל — תודה!" : "שליחת הודעה"}
          </button>
        </motion.form>
      </div>
    </section>
  );
}

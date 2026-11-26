export function Footer() {
  return (
    <footer className="border-t border-cream/10 bg-night py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-center md:flex-row md:text-right">
        <div>
          <p className="font-display text-3xl text-cream">נעמה בן יוסף</p>
          <p className="mt-1 font-accent text-sm tracking-[0.25em] text-gold/70">
            DUBBING · ANIMATION · STORY
          </p>
        </div>
        <p className="max-w-sm text-base text-cream/45">
          איורים מקוריים בהשראת עולמות אנימציה · © {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}

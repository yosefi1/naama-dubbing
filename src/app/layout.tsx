import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "נעמה בן יוסף | דיבוב ואנימציה",
  description:
    "אתר היכרות לנעמה בן יוסף — מדבבת ויוצרת קולות לדמויות אנימציה, דיסני, פיקסאר ועולמות קסומים.",
  openGraph: {
    title: "נעמה בן יוסף | דיבוב ואנימציה",
    description: "קול שמעיר דמויות לחיים — קטעי דיבוב, דמואים והיכרות.",
    locale: "he_IL",
    type: "website",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* Fredoka = rounded Pixar warmth (Hebrew); Nunito = soft UI */}
        <link
          href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&family=Nunito:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        {/* Preload carousel world backgrounds for fast swaps */}
        <link rel="preload" as="image" href="/art/bg-ice.png" />
        <link rel="preload" as="image" href="/art/bg-candy.png" />
        <link rel="preload" as="image" href="/art/bg-ocean.png" />
        <link rel="preload" as="image" href="/art/bg-lantern.png" />
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}

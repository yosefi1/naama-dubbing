# נעמה — אתר דיבוב ואנימציה

אתר היכרות מקצועי לנעמה: דמואים, קרדיטים, אודות ויצירת קשר.
עיצוב בסגנון סינמה־אגדה (השראה מדיסני / פיקסאר) — בעברית RTL.

## הרצה מקומית

```bash
npm install
npm run dev
```

פתחו [http://localhost:3000](http://localhost:3000).

## קטעי הדיבוב (הכי חשוב)

הסרטונים ב־`public/demos/` הם **העתק מלא באיכות מקור** — בלי דחיסה מחדש.

| קובץ | דמות |
|------|------|
| `elsa.mp4` | אלזה |
| `vanellope.mp4` | ונלופי |
| `ariel-song.mp4` | בת הים / שיר |
| `rapunzel.mp4` | רפונזל |

עדכון תוכן: `src/data/demos.ts` · מייל ליצירת קשר: `src/components/Contact.tsx`

> **Vercel Hobby** מוגבל ל־~100MB לפריסה. ארבעת הסרטונים יחד ~209MB.
> לפריסה באיכות מלאה: Vercel Pro, או אחסון חיצוני (Blob / R2 / YouTube לא־רשום) עם לינקים באתר — **בלי לדחוס את המקור**.

## פריסה ל־GitHub + Vercel

```bash
git init
git add .
git commit -m "Initial commit: Naama dubbing portfolio"
git branch -M main
git remote add origin https://github.com/<USER>/<REPO>.git
git push -u origin main
```

ב־[vercel.com](https://vercel.com):

1. Import את הריפו מ־GitHub
2. Framework: Next.js (אוטומטי)
3. Deploy

## השראה מהשוק

נלקחו רעיונות מאתרי VO מובילים (דמואים במרכז, פילטרים, חדרים קולנועיים)
ומתיקי דיבוב ישראליים (קרדיטים ברורים, עברית, דמויות לפי פרויקט) —
עם עיצוב מקורי ולא תבנית גנרית.

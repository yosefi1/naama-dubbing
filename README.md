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

הסרטונים הם **איכות מלאה בלי דחיסה מחדש**.

**PART 2 (ראשונים בקרוסלה)** — קבצים גדולים מאוחסנים ב־**Vercel Blob**:
מליפיסנט · אמא גותל · אטלנטיס · בית הינשוף · אולף/אנה · קאפהד

**קטעים קודמים** ב־`public/demos/`:
| קובץ | דמות |
|------|------|
| `elsa.mp4` | אלזה |
| `vanellope.mp4` | ונלופי |
| `ariel-song.mp4` | בת הים / שיר |
| `rapunzel.mp4` | רפונזל |

עדכון תוכן: `src/data/demos.ts` · כתובות Blob: `src/data/blobVideos.ts`

> קבצים מעל 100MB לא נכנסים ל־GitHub — לכן הם ב־Vercel Blob (איכות מלאה).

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

# מצפן יעלה ויבוא

כלי אינטרנטי מהיר לבירור ההוראה המעשית במקרה של שכחת יעלה ויבוא בתפילת העמידה ובברכת המזון, ולבקשת גשמים בברכת השנים. עברית, RTL, לוח ארץ ישראל והחלטות דטרמיניסטיות עם מקור לכל תשובה.

## פיתוח

Node.js 20 ומעלה:

```bash
pnpm install
pnpm dev
```

בדיקות: `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build`.

## תצורת Production

יש להגדיר בצד השרת את `CONTACT_TO_EMAIL`, `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` (דומיין מאומת ב־Resend). יש להגדיר `NEXT_PUBLIC_SITE_URL` לכתובת האתר הציבורית לצורך canonical ו־sitemap. אין להעלות ערכי סודות ל־Git.

טבלת אימות כללי הפסיקה: [docs/halachic-sources.md](docs/halachic-sources.md).

## בדיקות דפדפן לברכת המזון

הקובץ `scripts/qa-birkat-hamazon.mjs` בודק מסלולים ספרדיים ואשכנזיים ברוחב 390 וברוחב 1440, Back/Restart, מקורות, RTL, חריג ערבית ראש חודש בעמידה, sitemap ו־canonical. להפעלה יש להתקין Playwright ודפדפן Chromium בסביבת הבדיקות ולהפעיל את האתר.

```bash
QA_URL=http://127.0.0.1:3000 node scripts/qa-birkat-hamazon.mjs
```

אפשר להעביר `PLAYWRIGHT_MODULE` כמיקום חבילת Playwright שכבר מותקנת בסביבת בדיקות. צילומי המסך נשמרים ב־`outputs/qa` (לא נכלל ב־Git).

## ברך עלינו ובקשת גשמים

אחרי בחירת מנהג מופיעה בחירה בין יעלה ויבוא לבקשת גשמים. המנוע העצמאי `src/lib/rain-guidance.ts` מטפל בהשמטה בחורף, בבקשה בקיץ ובספק לפי הרגל הנוסח; אינו משתמש ב־AI בזמן ריצה. כללי המקור מתועדים בטבלת Audit ונבדקים אוטומטית. ראו גם `/barech-aleinu` ו־`/sources`.

בדיקת דפדפן במובייל ובמחשב (אותה סביבת Playwright של הבדיקה הקיימת):

```bash
QA_URL=http://127.0.0.1:3000 node scripts/qa-rain.mjs
```

יש להריץ גם `qa-birkat-hamazon.mjs` לבדיקת מסלולי יעלה ויבוא וברכת המזון דרך מסך הנושא החדש.

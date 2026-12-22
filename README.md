## 🎨 Version 5.0 — A unified premium color theme\n\n- Applied a calm teal, mist-blue and soft green background across all diary pages.\n- Updated panels, forms, tables, prayer tracker and navigation surfaces for consistent contrast and readability.\n- Kept saved data and diary calculations unchanged.\n\n# SyntaxMaruf Portfolio 🌿

I am Maruf Billah, a Computer Science and Engineering student at Daffodil International University.
Now I am in First year, 3rd semester.

Idea is mine, implemented with AI support.

## 🌐 Live website
https://syntaxmaruf.github.io/

## 📓 ProgressDiary — Version 4.9.0
Open [ProgressDiary](https://syntaxmaruf.github.io/progressdiary.html) from the portfolio.

ProgressDiary includes a weekly planner, daily log, reports, motivation, settings, history, backups, and a personal break room. The landing page and dashboard use a premium responsive design.

### Sign-in and data
- Google sign-in is required to open any part of the diary.
- There is no guest, local-only, or unsigned access mode.
- Existing browser records are migrated to the signed-in Google account when available.
- Migration keeps the original browser copy and preserves existing online records. Conflicting same-date browser records are retained in version history.
- Account records are stored in the ProgressDiary Firebase project and sync through the app.
- Use History & backups to export and protect your records.
- On Fridays, the Jumu’ah prayer row inside Daily Log’s prayer tracker has exactly two choices: Yes and No. All other prayer options remain unchanged.

## 🛠 Edit the website
- `index.html`: portfolio home page and sections.
- `styles.css`, `premium.css`, `readability.css`: portfolio design and readable text.
- `progressdiary.html`: diary page entry point.
- `diary.css`, `diary-entry.css`: diary layout and entry experience styles.
- `diary.js`, `diary-entry.js`: diary application and mandatory authentication gate.
- `diary-cloud.js`: Google account sign-in, migration and cloud sync.
- `data.js`: portfolio project information and links.
- `app.js`: project explorer, search and filters.
- `motion.js`: portfolio animation controls.
- `ProgressDiary-source.zip`: editable React and TypeScript source for the diary.

To rebuild the diary, extract its source, run `npm ci`, then `npx esbuild main.tsx --bundle --minify --jsx=automatic --outfile=diary.js`. Copy the stylesheet and public images beside the output; adjust image paths for the publishing directory.

## ✅ Checks
The app now blocks the diary interface until Firebase confirms Google authentication. Existing browser data migration is designed to retain the original browser copy and existing online records. Test Google sign-in, migration, and account sync in the deployed site before using it for important records.

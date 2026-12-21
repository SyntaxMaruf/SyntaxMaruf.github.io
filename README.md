# SyntaxMaruf Portfolio 🌿

I am Maruf Billah, a Computer Science and Engineering student at Daffodil International University.
Now I am in First year, 3rd semester.

Idea is mine, implemented with AI support.

## 🌐 Live website
https://syntaxmaruf.github.io/

## 📓 ProgressDiary
Open [ProgressDiary](https://syntaxmaruf.github.io/progressdiary.html) from the portfolio.

ProgressDiary includes a weekly planner, daily log, reports, motivation, settings, history, backups, and a personal break room. The entry page has a responsive, softly layered design and a Google-first sign-in option.

### Sign-in and data
- Continue with Google to access the same account diary on supported devices.
- Account records are stored in the ProgressDiary Firebase project and sync through the app.
- Browser-only mode is available when you prefer to keep records on one device.
- Browser-only records are stored in that browser. They do not automatically sync to other devices.
- Use History & backups to export and protect your records.
- Signing in does not automatically merge an existing browser diary. Use the in-app connect option when offered, and review the records before relying on the account copy.

## 🛠 Edit the website
- `index.html`: portfolio home page and sections.
- `styles.css`, `premium.css`, `readability.css`: portfolio design and readable text.
- `progressdiary.html`: diary page entry point.
- `diary.css`, `diary-entry.css`: diary layout and entry experience styles.
- `diary.js`, `diary-entry.js`: diary application and entry interaction.
- `diary-cloud.js`: Google account sign-in and cloud sync.
- `data.js`: portfolio project information and links.
- `app.js`: project explorer, search and filters.
- `motion.js`: portfolio animation controls.
- `ProgressDiary-source.zip`: editable React and TypeScript source for the diary.

To rebuild the diary, extract its source, run `npm ci`, then `npx esbuild main.tsx --bundle --minify --jsx=automatic --outfile=diary.js`. Copy the stylesheet and public images beside the output; adjust image paths for the publishing directory.

## ✅ Checks
The existing diary application and data-handling code were preserved. The visual update is added as a separate stylesheet and entry script. Test Google sign-in, browser-only mode, and account sync in the deployed site before using it for important records.

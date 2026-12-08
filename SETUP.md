# Stube

Local (dashboard + CSV): `npm run dev` → http://localhost:3000, answers in `data/responses.csv`.

Hosted (GitHub Pages): `NEXT_PUBLIC_BASE_PATH=/stube NEXT_PUBLIC_SUBMIT_URL=<apps script url> npm run build:static`
then publish `out/` to the `gh-pages` branch.

Collecting answers online: create a Google Sheet → Extensions → Apps Script → paste `google-apps-script.js`
→ Deploy → Web app → "Anyone" → copy the URL into `NEXT_PUBLIC_SUBMIT_URL` and rebuild.
Without it, answers are only kept in the respondent's own browser.

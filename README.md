# Wedding Invitation — Sajith & Suhara

Next.js 15 + Tailwind CSS v4 + Framer Motion digital wedding invitation.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Edit the content

All names, parents, date, event, venue, dress code and photos are in `app/data.ts`.
Images live in `public/photos` and `public/eucalyptus-seal`.

## Personalised links — `/admin`

Open `/admin`, choose a prefix and type the guest's name, then **Generate Link**.
Each guest gets `{site}/{name}` (e.g. `/Mr.%20Sanjaya`), and the invitation greets them by name.
Set `NEXT_PUBLIC_SITE_URL` (e.g. `https://your-domain.com`) if links should use a domain other than the one `/admin` is opened on.

## RSVP & Wishes → Google Sheets

1. Open the spreadsheet → **Extensions → Apps Script**, replace `Code.gs` with `google-apps-script/Code.gs`, save.
2. Optional: run `setup` once to create the **RSVP** and **Wishes** sheets now (they are otherwise created on the first submission).
3. **Deploy → New deployment → Web app**, Execute as **Me**, Who has access **Anyone**, then copy the `/exec` URL.
4. Put that URL in the `GOOGLE_SCRIPT_URL` environment variable (e.g. on Vercel), or in `sheetsWebAppUrl` in `app/data.ts`.

Wishes are saved only to the sheet and are never displayed on the invitation.

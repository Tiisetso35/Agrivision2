# AgriVision Lesotho website (React + Vite + React Router)

## Commands
    npm install
    npm run dev       # local development
    npm run build     # production build in dist/
    npm run preview   # preview the build

## Routes
/ (Home), /about, /projects, /get-involved, /partners, /contact, and a 404 page for anything else.
Hosting rewrites for client-side routing are included: `public/_redirects` (Netlify, Cloudflare Pages) and `vercel.json` (Vercel).

## Forms: connecting them
All four forms (participation, partnership, contact) POST JSON to `VITE_FORM_ENDPOINT`.
1. Create a form with an approved service (for example Formspree) that emails AgriVision.
2. Copy `.env.example` to `.env` and set `VITE_FORM_ENDPOINT` to the endpoint URL (also set it in your host's environment settings).
3. Rebuild, submit a test enquiry, and confirm the email arrives before launch.
Until then, forms show an honest "not connected" message and never claim success. They include a honeypot field for basic spam protection. Add the service's own CAPTCHA/rate limiting for stronger protection.

## Content to edit
- `src/data/site.js`: contact details, focus areas and projects. Fields set to `null` (address, hours, Facebook URL) are hidden until supplied.
- Pages show dashed "Content needed from AgriVision" boxes where approved content is missing.
- Project photos are illustrative; replace with the exact project photos.

## Information still required from AgriVision
Registration status and history; approved mission and vision; confirmed volunteer opportunities; public address, office hours and map location; Facebook URL and other verified social links; confirmation of whether any investment products are authorized (currently none stated); approved logo files; final domain for sitemap.xml; privacy policy wording.

## Updating content (no code changes needed)
Edit the files in `src/data/`: `team.js`, `events.js`, `procurement.js`, `jobs.js`, `gallery.js`. Each file has an example entry in a comment. Events, notices and vacancies switch to past/closed automatically after their dates.

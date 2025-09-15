# FirstPlace Auto Detailing — Website

## How to run locally
1. Install Node.js 18+
2. In the project folder:
   ```bash
   npm install
   npm run dev
   # open http://localhost:3000
   ```

## Deploy to Vercel
1. Go to https://vercel.com → New Project → **Import** the repo (or drag & drop the folder).
2. Framework: **Next.js** (auto-detected). Build command: `npm run build`, Output dir: `.next` (auto).
3. After the first deploy, open **Project Settings → Environment Variables** and add:
   - `RESEND_API_KEY` = your key from https://resend.com
   - `RESEND_FROM` = `FirstPlace <no-reply@yourdomain.com>` (use a domain set up in Resend; you can test with a `@resend.dev` address)
   - `CONTACT_TO` = where messages should go (your email)
4. Redeploy.

## Contact form (serverless email)
- The form on `/contact` posts to `/api/contact` which sends an email via **Resend**.
- Edit recipients or subject in `pages/api/contact.ts`.
- If you prefer Formspree (no backend), replace the form with their action URL.

## Change content
- Brand settings: `components/Brand.ts`
- Packages/add-ons: `components/Packages.tsx`
- Logo: `public/logo-solid.png`
- Gallery images: `public/gallery/`


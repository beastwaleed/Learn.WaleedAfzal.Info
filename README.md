# Learn with Waleed

Personal learning platform and digital storefront by Waleed Afzal.

Site: https://learn.waleedafzal.info

The site sells programming notes, cheat sheets, recorded courses, and bundles.
It also publishes free tutorials. Payments are manual and verified by the admin.

## What it does

- Public site with courses, notes, tutorials, and guides.
- Customer accounts with a personal library and course access.
- Manual payments through Meezan Bank, Easypaisa, and JazzCash.
- Admin panel for products, courses, tutorials, orders, customers, and payment review.

## Tech stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- MongoDB with Mongoose
- NextAuth (credentials)
- Zod for validation

## Run it locally

You need Node.js 20 or newer and a MongoDB connection.

1. Install dependencies.

```bash
npm install
```

2. Create a `.env.local` file in the project root. See the env vars below.

3. Start the dev server.

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Environment variables

Set these in `.env.local` (local) or in your hosting panel (production).

- `MONGODB_URI` — MongoDB connection string.
- `AUTH_SECRET` — random secret, 32 chars or more.
- `AUTH_URL` — site URL, e.g. https://learn.waleedafzal.info
- `NEXT_PUBLIC_SITE_URL` — same as the site URL.
- `NEXT_PUBLIC_APP_URL` — same as the site URL.
- `RESEND_API_KEY` — optional, for transactional email.
- `EMAIL_FROM` — sender address for email.
- `PRIVATE_STORAGE_PATH` — folder outside the web root for private files.
- `GOOGLE_SITE_VERIFICATION` — Google Search Console HTML tag code.

## Build and start

```bash
npm run build
npm start
```

## Deployment

This project deploys on 24hostio cPanel with the Node.js app setup.
See `docs/DEPLOYMENT.md` for the full steps.

## Notes

This repository is a private project for personal use. It is not open for cloning or contributions.
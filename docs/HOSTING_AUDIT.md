# Hosting & Environment Audit (`docs/HOSTING_AUDIT.md`)

**Date:** 2026-12-22  
**Target Domain:** `https://learn.waleedafzal.info`  
**Hosting Provider:** 24hostio  

---

## 1. Detected Local Environment

Inspected workspace: `d:\Waleed\Learn.waleedafzal.info`

- **Operating System:** Windows
- **Node.js:** `v22.14.0`
- **npm:** `10.9.2`
- **Git:** `git version 2.52.0.windows.1`
- **Workspace State:** Empty directory (no existing React app, no `package.json`, no deployment configs, no `.env` files).
- **Reference Documents:** `SRS.md`, `PRD.md`, and `PROJECT_MASTER_SPECIFICATION.md` were not found in `d:\Waleed\Learn.waleedafzal.info` or its parent directory.

---

## 2. Hosting Capabilities (24hostio) — Confirmed

- **Control Panel:** cPanel
- **Node.js App Support:** Confirmed available (cPanel Node.js Selector / Passenger).
- **Recommended Architecture:** **Option A** — Deploy the full Next.js App Router application directly on 24hostio under `learn.waleedafzal.info` in an isolated Node.js application directory, keeping the existing React website untouched.
- **Note for Deployment:** Verify the available Node.js version in cPanel (Next.js 15 requires Node.js >= 18.18 / 20+), configure `NEXTAUTH_SECRET` / `AUTH_SECRET`, `MONGODB_URI`, and email/storage env vars in cPanel's Node.js App environment variables UI, and ensure `learn.waleedafzal.info` points to the Next.js app's Passenger root.

---

## 3. Recommended Deployment Architecture Options

Depending on what 24hostio supports:

### Option A: 24hostio Supports Persistent Node.js (e.g., cPanel Node.js Selector / Passenger)
- Deploy the Next.js App Router application directly on 24hostio under `learn.waleedafzal.info` in an isolated app directory.
- Use MongoDB Atlas Free Tier (`M0`) for the database.
- Store private files (paid PDFs, payment proofs) in a non-public directory on 24hostio (if disk/bandwidth allows) or Cloudflare R2 free tier.

### Option B: 24hostio is Static/PHP-Only (No Persistent Node.js)
- **Do not** attempt to force Next.js SSR onto static/PHP hosting.
- Keep the existing React site on 24hostio untouched.
- Deploy the Next.js App Router application on a free Node.js-compatible host (e.g., **Vercel** Hobby tier or **Cloudflare** / **Render** free tier) and point the `learn.waleedafzal.info` DNS `CNAME`/`A` record to it.
- Use MongoDB Atlas Free Tier (`M0`) + Cloudflare R2 Free Tier + Resend Free Tier.

---

## 4. Blockers & Next Steps

### Current Blockers
1. **Missing Reference Documents:** `SRS.md`, `PRD.md`, and `PROJECT_MASTER_SPECIFICATION.md` are not in the workspace.
2. **Unverified 24hostio Capabilities:** Need confirmation on Node.js/SSR support and subdomain setup for `learn.waleedafzal.info`.

### Next Steps
1. Obtain `SRS.md`, `PRD.md`, and `PROJECT_MASTER_SPECIFICATION.md` and place them in `docs/`.
2. Confirm 24hostio hosting capabilities (or choose Option B if 24hostio is static/PHP-only).
3. Proceed to **Phase 1 — Project Foundation** once the documents are reviewed and hosting is confirmed.

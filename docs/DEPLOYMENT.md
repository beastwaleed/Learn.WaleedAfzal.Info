# Deployment Guide (`learn.waleedafzal.info` on 24hostio cPanel)

## 1. Prerequisites
- 24hostio cPanel with **Setup Node.js App** (Node.js >= 20 recommended).
- MongoDB Atlas Free Tier (`M0`) cluster and connection string (`MONGODB_URI`).
- Subdomain `learn.waleedafzal.info` configured in cPanel with AutoSSL / Let's Encrypt enabled.

## 2. Environment Variables (Configure in cPanel Node.js App UI)
- `NEXT_PUBLIC_APP_URL=https://learn.waleedafzal.info`
- `AUTH_URL=https://learn.waleedafzal.info`
- `AUTH_SECRET=<32+ char random secret>`
- `MONGODB_URI=<MongoDB Atlas SRV string>`
- `RESEND_API_KEY=<optional Resend API key>`
- `EMAIL_FROM=noreply@learn.waleedafzal.info`
- `PRIVATE_STORAGE_PATH=/home/<cpanel-user>/learn_private_storage` (outside `public_html`)

## 3. Build & Start
1. Upload/pull the repository into an isolated directory (e.g. `/home/<cpanel-user>/learn-app`), separate from the existing React website.
2. In cPanel **Setup Node.js App**:
   - Set **Application root** to `learn-app`
   - Set **Application URL** to `learn.waleedafzal.info`
   - Run `npm install` and `npm run build`
   - Start/Restart the Node.js application (`npm start`).

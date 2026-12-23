# Learn Platform — Project Master Specification
## Product, Technical Architecture, Build Plan, and Operations

**Domain:** `learn.waleedafzal.info`  
**Brand:** Independent educational brand  
**Baseline date:** 22 December 2026  
**Status:** Planning baseline; hosting compatibility is a deployment gate.

This file is the implementation-oriented companion to `SRS.md` and `PRD.md`.

---

# 1. Executive summary

Build a full-stack educational website that combines:
1. Public tutorials and SEO content.
2. A storefront for notes, PDFs, recorded courses, bundles, and resources.
3. Customer accounts and a personal learning library.
4. Manual payment submission using Meezan Bank, Easypaisa, and JazzCash.
5. An admin review process that verifies actual funds before granting access.
6. Private file delivery and recorded course access.

The initial release should use free/open-source tools and free service tiers wherever practical. Existing domain and hosting are assumed to be already paid for. Avoid introducing paid services unless the existing hosting cannot provide a required capability or a free allowance is exceeded.

# 2. Critical decisions

- Domain: `learn.waleedafzal.info`.
- Brand: independent brand, not a sub-page of 1 Minute Web Dev.
- Audience: Pakistan and international visitors.
- Initial manual checkout currency: PKR.
- Payment methods displayed: Meezan Bank, Easypaisa, JazzCash.
- Payment mode: customer transfers manually and uploads proof.
- Verification: human admin verifies the actual received funds.
- Access: login required; approved products appear in the user's account.
- Courses: pre-recorded.
- No automated card gateway in initial release.
- No automated WhatsApp Business API in initial release.
- International visitors can browse, but international card checkout is not available until a supported gateway is integrated.

# 3. Free-first technology stack

| Layer | Choice | Cost / notes |
|---|---|---|
| Framework | Next.js App Router | Free/open source |
| Language | TypeScript | Free |
| Styling | Tailwind CSS | Free |
| UI components | shadcn/ui + Radix UI | Free/open source |
| Icons | Lucide | Free/open source |
| Database | MongoDB Atlas Free | Free within limits; currently 512 MB for Free cluster |
| ODM | Mongoose | Free/open source |
| Authentication | Auth.js (or Better Auth) | Free/open source |
| Validation | Zod | Free/open source |
| Forms | React Hook Form | Free/open source |
| Rich text | Tiptap community packages or Markdown | Free core; verify optional extensions |
| PDF rendering | PDF.js / react-pdf | Free/open source |
| Charts | Recharts | Free/open source |
| Email | Resend free tier or hosting SMTP | Free within limits; quotas may change |
| File storage | Existing hosting private storage, if supported | Included in existing hosting |
| Alternative object storage | Cloudflare R2 | Free allowance: 10 GB-month, 1M Class A and 10M Class B operations; overages cost money |
| Video | Existing hosting only if suitable; otherwise evaluate a dedicated host | Can become a cost centre |
| Analytics | Google Analytics 4 | Free |
| SEO | Google Search Console | Free |
| Error monitoring | Start with server logs; optional Sentry free tier | Check current limits |
| Source control | Git + GitHub Free | Free within plan limits |
| Deployment | Existing hosting if Node-compatible | Already purchased |
| WhatsApp | wa.me click-to-chat link initially | Free; automated API can incur charges |

## 3.1 Avoid unnecessary paid services
Do not add these in the first release unless a concrete need appears:
- Paid authentication service.
- Paid database tier.
- Paid email plan.
- WhatsApp API automation.
- Paid analytics.
- Paid UI kit.
- Paid CMS.
- Paid PDF viewer.
- Paid payment gateway.

## 3.2 Free-tier warnings
Free does not mean unlimited or guaranteed production capacity:
- MongoDB Atlas Free is small and has operational limits.
- R2 has a monthly free allowance; monitor usage.
- Email providers impose sending and verification limits.
- Existing hosting may limit Node processes, memory, storage, CPU, or outbound connections.
- Video bandwidth can become expensive or exceed shared-hosting limits.
- Free plans and quotas can change; re-check official pricing before launch.

# 4. Hosting compatibility gate — do this before coding too far

The owner has purchased hosting, but provider and plan are not yet known. Confirm:

1. Does the plan support Node.js applications?
2. Which Node.js versions are available? Use a version supported by the chosen Next.js release.
3. Can a Node process stay running for the website?
4. Does it support Next.js server-side rendering and Route Handlers?
5. Can the project be deployed through Git, SSH, or a Node application manager?
6. Is there enough RAM and CPU for the Next.js process?
7. Can environment variables be configured securely?
8. Does it provide private storage outside the public web root?
9. Are file upload limits and disk quotas adequate?
10. Are outbound HTTPS requests to MongoDB, email, and storage services allowed?
11. Does the plan provide SSL for the subdomain?
12. Are backups included, and how can they be restored?

### Deployment decision
- **If Node.js server support exists:** deploy the full Next.js application on the existing hosting.
- **If only static hosting exists:** this project cannot run as designed as a static export because authentication, database operations, private uploads, order handling, and admin approval need a server. Use a compatible Node host or a different backend deployment.
- Do not assume that cPanel automatically supports Next.js. cPanel Node.js application support depends on the host's installed packages and plan.

# 5. High-level architecture

```text
Browser
  |
  v
Next.js application
  |-- Public pages / SEO
  |-- Authentication and customer dashboard
  |-- Admin dashboard
  |-- Checkout and order creation
  |-- Payment proof submission
  |-- Course and library access
  |
  +------ MongoDB Atlas
  |         users, products, orders, payments,
  |         entitlements, lessons, progress, logs
  |
  +------ Private file storage
  |         paid PDFs, payment proofs, resources
  |
  +------ Email provider / hosting SMTP
  |         customer and admin notifications
  |
  +------ Optional video host
  |         protected recorded lessons
  |
  +------ WhatsApp click-to-chat link
            manual customer/admin contact
```

# 6. Application architecture

Use a modular monolith initially. One Next.js codebase is simpler and cheaper to deploy than a separate frontend and Express backend.

Recommended logical layers:
- `app/`: routes, pages, layouts, route handlers.
- `components/`: reusable UI.
- `features/`: feature-specific UI and logic where useful.
- `models/`: Mongoose schemas.
- `services/`: business workflows.
- `lib/db/`: database connection.
- `lib/auth/`: authentication/session helpers.
- `lib/storage/`: private file storage.
- `lib/email/`: email sending.
- `lib/permissions/`: authorization helpers.
- `lib/validation/`: Zod schemas.
- `config/`: site and payment configuration.
- `types/`: shared TypeScript types.

Do not put payment approval business logic directly inside a button component or page. The admin page should call a server-side payment service.

# 7. Suggested folder structure

```text
learn-platform/
├── app/
│   ├── (marketing)/
│   │   ├── page.tsx
│   │   ├── courses/
│   │   ├── notes/
│   │   ├── resources/
│   │   ├── tutorials/
│   │   ├── about/
│   │   ├── contact/
│   │   └── policies/
│   ├── (auth)/
│   │   ├── login/
│   │   ├── register/
│   │   ├── verify-email/
│   │   └── forgot-password/
│   ├── checkout/
│   ├── orders/
│   ├── dashboard/
│   │   ├── page.tsx
│   │   ├── my-courses/
│   │   ├── my-library/
│   │   ├── orders/
│   │   ├── payments/
│   │   └── profile/
│   ├── learn/[courseSlug]/
│   ├── admin/
│   │   ├── dashboard/
│   │   ├── orders/
│   │   ├── payments/
│   │   ├── products/
│   │   ├── courses/
│   │   ├── lessons/
│   │   ├── users/
│   │   ├── categories/
│   │   ├── coupons/
│   │   ├── content/
│   │   ├── reports/
│   │   ├── notifications/
│   │   └── settings/
│   └── api/
│       ├── orders/
│       ├── payments/
│       ├── uploads/
│       ├── downloads/
│       ├── courses/
│       └── notifications/
├── components/
│   ├── ui/
│   ├── layout/
│   ├── marketing/
│   ├── products/
│   ├── checkout/
│   ├── learning/
│   └── admin/
├── models/
├── services/
├── lib/
│   ├── auth/
│   ├── db/
│   ├── storage/
│   ├── email/
│   ├── permissions/
│   └── validation/
├── config/
├── hooks/
├── types/
├── public/
└── docs/
```

# 8. Main pages and requirements

## Public
- Home: value proposition, featured courses, notes, free resources, latest tutorials, trust signals.
- Courses listing: search, category filters, cards.
- Course detail: overview, outcomes, curriculum, sample lesson, instructor, price, FAQ.
- Notes listing: categories, filters, previews.
- Note detail: what is included, sample pages, file format, price.
- Resources: free and paid resources.
- Tutorials/blog: readable articles with internal links.
- About, Contact, FAQ, Terms, Privacy, Refund Policy.

## Customer
- Dashboard overview.
- My Courses.
- My Library.
- My Orders.
- Payment History.
- Profile and password settings.
- Support/contact details.

## Admin
- Dashboard statistics.
- Pending payment queue.
- Payment proof viewer.
- Order management.
- Product and category management.
- Course/module/lesson editor.
- User management.
- Coupon management.
- Tutorial/blog management.
- Notification log.
- Reports/export.
- Payment instructions and general settings.
- Admin activity/audit logs.

# 9. Manual payment workflow

## 9.1 Customer workflow
1. Customer must be logged in.
2. Customer clicks Buy.
3. Server validates product is published and purchasable.
4. Server calculates price and creates an order with a unique order number.
5. Customer selects Meezan, Easypaisa, or JazzCash.
6. Site shows the correct configured instructions and exact amount.
7. Customer transfers funds using their own bank/wallet app.
8. Customer returns to the order page.
9. Customer submits sender name, transaction/reference ID, amount, transfer date/time, and proof.
10. Site confirms submission and changes order to `under_review`.
11. Customer can view status from their account.

## 9.2 Admin workflow
1. New submission appears at top of Pending Payments.
2. Admin opens order and proof.
3. Admin checks actual incoming transaction in the relevant bank/wallet account.
4. Admin compares amount, date, sender, reference, and order.
5. Admin approves or rejects with reason.
6. Server validates the order is still eligible.
7. Approval service marks order paid and creates entitlements once.
8. Email is sent to customer.
9. Audit log stores actor, action, timestamp, order, and decision.

## 9.3 Payment statuses
Order status:
- `awaiting_payment`
- `under_review`
- `paid`
- `rejected`
- `expired`
- `refunded`
- `cancelled`

Payment submission status:
- `pending`
- `needs_information`
- `approved`
- `rejected`
- `superseded`

## 9.4 Anti-fraud rules
- Screenshot is not proof of funds by itself.
- Admin must check actual bank/wallet balance or transaction history.
- Flag duplicate transaction references.
- Compare exact amount and order currency.
- Preserve previous submissions and decisions.
- Only admin can approve.
- Approval must be idempotent.
- Never let the client set an order to paid.
- Do not accept arbitrary client-submitted price/discount values.
- Do not store wallet PINs, bank passwords, OTPs, or card data.

# 10. Product and course model

## Product types
- `note`
- `course`
- `bundle`
- `resource`

## Common product fields
- `title`
- `slug`
- `shortDescription`
- `description`
- `type`
- `categoryIds`
- `tags`
- `thumbnailKey`
- `previewKeys`
- `priceAmount`
- `currency`
- `discountAmount` or `salePrice`
- `status` (`draft`, `published`, `archived`)
- `isFeatured`
- `seoTitle`
- `seoDescription`
- timestamps

## Course fields
- Product/course metadata.
- Ordered modules.
- Ordered lessons.
- Lesson title and description.
- Video asset/provider reference.
- Supplementary resources.
- Preview/free flag.
- Publication state.

## Bundle behaviour
A bundle references existing products. When an order is approved, create entitlements for every included product. Prevent duplicate entitlements.

# 11. Database collections

Recommended collections:
1. `users`
2. `products`
3. `categories`
4. `orders`
5. `payments`
6. `entitlements`
7. `courses` (or course data within products)
8. `modules`
9. `lessons`
10. `progress`
11. `coupons`
12. `notifications`
13. `auditLogs`
14. `siteSettings`

## Order record (illustrative)
```ts
type OrderStatus =
  | "awaiting_payment"
  | "under_review"
  | "paid"
  | "rejected"
  | "expired"
  | "refunded"
  | "cancelled";

interface Order {
  orderNumber: string;
  userId: ObjectId;
  items: Array<{
    productId: ObjectId;
    titleSnapshot: string;
    typeSnapshot: string;
    unitAmount: number;
    quantity: number;
    lineTotal: number;
  }>;
  currency: "PKR";
  subtotal: number;
  discountTotal: number;
  total: number;
  status: OrderStatus;
  createdAt: Date;
  paidAt?: Date;
}
```

Use integer amounts in the smallest currency unit or a rigorously defined decimal approach. Do not use floating-point calculations for money.

## Payment record (illustrative)
```ts
interface PaymentSubmission {
  orderId: ObjectId;
  userId: ObjectId;
  method: "meezan" | "easypaisa" | "jazzcash";
  senderName: string;
  senderAccountLastDigits?: string;
  transactionReference: string;
  amount: number;
  currency: "PKR";
  transferredAt: Date;
  proofStorageKey: string;
  status: "pending" | "needs_information" | "approved" | "rejected" | "superseded";
  reviewedBy?: ObjectId;
  reviewedAt?: Date;
  rejectionReason?: string;
  createdAt: Date;
}
```

## Entitlement record (illustrative)
```ts
interface Entitlement {
  userId: ObjectId;
  productId: ObjectId;
  orderId: ObjectId;
  status: "active" | "revoked";
  grantedAt: Date;
  revokedAt?: Date;
  revokedReason?: string;
}
```

Create unique constraints/indexes for order number and appropriate entitlement combinations. Index common searches such as user, order status, payment status, transaction reference, slug, and creation date.

# 12. API / server action inventory

The exact implementation may use Route Handlers or Server Actions. Keep the same authorization and validation rules.

## Authentication
- Register.
- Login.
- Logout.
- Verify email.
- Request password reset.
- Complete password reset.

## Products
- List published products.
- Get product by slug.
- Admin create/update/archive product.
- Admin upload thumbnail and previews.

## Orders
- Create order.
- Get current user's order.
- List current user's orders.
- Admin list/filter orders.
- Admin update permitted order status.

## Payments
- Get payment instructions for an order.
- Submit payment proof.
- Customer view own payment status.
- Admin list/filter submissions.
- Admin view proof via protected route.
- Admin approve payment.
- Admin reject payment.
- Admin request more information.

## Entitlements and downloads
- List current user's library.
- Check access to product.
- Generate protected file download.
- Revoke entitlement (admin).

## Courses
- Get course curriculum.
- Get lesson subject to entitlement.
- Save lesson progress.
- Admin create/update module and lesson.

## Notifications
- Send transactional email from server.
- Record delivery attempt/result.
- Admin view notification logs.

Every endpoint/action must validate session, role, ownership, request data, and current resource state.

# 13. File storage rules

- Never store PDFs or screenshots as base64 inside MongoDB.
- Never place paid PDFs or payment screenshots in a public static folder.
- Use a private bucket or private directory outside public web root.
- Store file keys and metadata in MongoDB.
- Check ownership/entitlement on the server before generating access.
- Use short-lived signed URLs or authenticated streaming.
- Restrict file type, size, and actual file signature.
- Use random storage keys, not user-provided filenames as storage paths.
- Separate `payment-proofs/` from `paid-products/`.
- Restrict payment-proof access to admins.
- Keep backups and define retention/deletion rules.
- For videos, use a provider with private/tokenized playback; avoid exposing permanent raw URLs.

# 14. Notifications

Initial free-first approach:
- Transactional email via hosting SMTP if reliable, or a free email provider tier.
- Admin dashboard notification badge/list.
- WhatsApp click-to-chat link with a prefilled order number/message.
- Manual WhatsApp communication during the MVP.

Email events:
- Order created.
- Payment proof submitted (admin).
- Payment submitted confirmation (customer).
- Payment approved (customer).
- Payment rejected (customer).
- Product access granted (customer).

Automated WhatsApp API can be evaluated later; it may incur Meta/provider charges and requires proper business setup and message-template/opt-in compliance.

# 15. Security checklist

- HTTPS.
- Secure cookies and sessions.
- Password hashing via trusted auth library.
- Server-side role and ownership checks.
- Zod validation for all inputs.
- Rate limiting on login, password reset, payment submit, and uploads.
- CSRF protections appropriate to chosen auth architecture.
- File size/type/signature validation.
- Private storage.
- Signed/short-lived file URLs.
- No secrets in client bundles.
- Environment variables for credentials.
- Database least privilege and IP restrictions where practical.
- Admin 2FA where possible.
- Audit logs for approval, rejection, access revocation, settings changes.
- Idempotent payment approval.
- Unique entitlement constraint.
- Backup and restore test.
- Error logging and alerting.

# 16. SEO and marketing

## SEO
- Server-render public pages.
- Unique metadata per page.
- Clean slugs.
- Sitemap and robots.
- Canonical URLs.
- Open Graph metadata.
- Breadcrumbs.
- Relevant structured data.
- Internal links from tutorials to related products.
- Optimize images and Core Web Vitals.
- Noindex dashboard, admin, checkout, and payment pages.

## Content funnel
YouTube/Instagram/search → useful free tutorial → relevant free sample → paid notes/course → account purchase → follow-up content/email.

## Suggested initial content categories
- HTML/CSS
- JavaScript
- React
- Next.js
- Node.js
- APIs
- MERN stack
- Programming fundamentals
- Database concepts
- Interview preparation

Avoid thin or mass-generated pages. Prioritize original examples, clear explanations, useful visuals, and practical projects.

# 17. Admin dashboard KPIs

- Total orders.
- Approved revenue.
- Pending payment submissions.
- Rejected submissions.
- Registered users.
- Best-selling products.
- Revenue by product.
- Revenue by payment method.
- Average payment review time.
- Refunds.
- Course enrollments and progress (after progress tracking is implemented).

Only count approved/paid orders as revenue. Keep pending submissions out of confirmed revenue totals.

# 18. Development plan

## Phase 0 — hosting and project validation
- Confirm provider and hosting plan.
- Verify Node.js support and version.
- Verify persistent app process.
- Verify environment variables.
- Verify storage and backup capabilities.
- Test deployment of a minimal Next.js application to the subdomain.
- Set up Git repository and environment separation.

**Exit condition:** A basic Next.js server-rendered page is live at the subdomain over HTTPS.

## Phase 1 — foundation
- Create Next.js TypeScript project.
- Configure Tailwind and shadcn/ui.
- Set up MongoDB connection.
- Set up authentication.
- Implement roles and protected layouts.
- Build public navigation and base design.

**Exit condition:** Guest, customer, and admin access are separated correctly.

## Phase 2 — public catalogue and CMS
- Build home, courses, notes, resources, tutorials.
- Create product/category models.
- Build admin product management.
- Implement product detail pages and SEO metadata.

**Exit condition:** Admin can publish a product and customer can browse it.

## Phase 3 — orders and manual payments
- Implement server-side order pricing.
- Generate unique order numbers.
- Configure three payment instruction methods.
- Build payment submission form.
- Store proofs privately.
- Build admin review queue.
- Add duplicate transaction reference warning.
- Implement approval/rejection and audit logs.

**Exit condition:** A test customer can submit proof; admin can approve; access is granted once.

## Phase 4 — library and course delivery
- Build customer library.
- Implement protected PDF access.
- Build course/module/lesson editor.
- Integrate video delivery.
- Build course learning page.
- Add basic progress if time permits.

**Exit condition:** Approved customer can access their purchase; unapproved customer cannot.

## Phase 5 — notifications and reporting
- Configure transactional email.
- Add admin notification list.
- Add WhatsApp click-to-chat.
- Build reports and CSV export.
- Add basic analytics.

**Exit condition:** Important order/payment events are visible and communicated.

## Phase 6 — hardening and launch
- Test mobile layouts.
- Test access-control cases.
- Test invalid and duplicate submissions.
- Test upload restrictions.
- Test database backup and restore.
- Configure SEO and analytics.
- Publish policies.
- Run production smoke tests.

**Exit condition:** All MVP acceptance criteria pass.

# 19. Testing scenarios

Must test at minimum:
1. Guest cannot open admin pages.
2. Customer A cannot access Customer B's order.
3. Customer cannot mark an order as paid.
4. Uploading a screenshot does not grant access.
5. Rejected payment grants no entitlement.
6. Approved payment grants exactly one entitlement.
7. Repeated approval does not duplicate access or revenue.
8. Duplicate transaction reference is flagged.
9. Wrong amount is visible to admin and not auto-approved.
10. Invalid file extension or oversized proof is rejected.
11. Direct public URL to paid PDF does not work.
12. Customer without entitlement cannot request protected file.
13. Admin can view proof; ordinary customer cannot.
14. Product unpublished after order creation follows defined order policy.
15. Email failure does not reverse a valid approval; failure is logged and retryable.
16. Database outage produces a safe error and does not create a false paid state.

# 20. Environment variables

Example names only; values must be configured privately:

```env
NODE_ENV=production
NEXT_PUBLIC_SITE_URL=https://learn.waleedafzal.info

MONGODB_URI=
AUTH_SECRET=

EMAIL_FROM=
RESEND_API_KEY=

STORAGE_ENDPOINT=
STORAGE_BUCKET=
STORAGE_ACCESS_KEY_ID=
STORAGE_SECRET_ACCESS_KEY=

ADMIN_EMAIL=
```

Do not commit `.env` files or secrets to Git. Only variables intentionally prefixed `NEXT_PUBLIC_` should be exposed to the browser.

# 21. Release scope

## Required for MVP
- Public pages and tutorials.
- Authentication.
- Product catalogue.
- Admin product management.
- Order creation.
- Manual payment options.
- Proof submission.
- Admin verification and audit.
- Entitlement creation.
- Customer library.
- Protected PDF access.
- Recorded course access.
- Email notifications.
- SEO basics.
- Security and backups.

## Defer
- Automated payment gateway.
- International card processing.
- Automated WhatsApp.
- Subscriptions.
- Affiliate system.
- Certificates.
- Advanced quizzes.
- Live classes.
- Multi-instructor marketplace.
- Native mobile apps.

# 22. Launch operations

Daily:
- Review pending payments.
- Verify transactions in the actual bank/wallet app.
- Approve or reject submissions.
- Check failed email notifications.
- Respond to support requests.

Weekly:
- Review sales and product performance.
- Check backups.
- Review suspicious/duplicate payment submissions.
- Update product content and tutorials.
- Check storage and service quotas.

Monthly:
- Review hosting resource usage.
- Review database and storage quotas.
- Review account and provider terms.
- Export sales and order reports.
- Review refund/dispute cases.

# 23. Known risks and unresolved inputs

The following are not yet known and must not be guessed:
- Hosting provider and plan.
- Whether Node.js server hosting is enabled.
- Hosting storage and private-file support.
- Whether the host allows long-running processes.
- Which exact account types will receive payments.
- Whether personal bank/wallet account terms allow the planned volume/type of business collections.
- Final refund policy and payment review SLA.
- Video hosting choice.
- Whether email sending through hosting SMTP is reliable.

# 24. Official references

- Next.js deployment options: https://nextjs.org/docs/pages/getting-started/deploying
- cPanel Node.js application requirements: https://docs.cpanel.net/knowledge-base/web-services/how-to-install-a-node.js-application/
- MongoDB Atlas free cluster limits: https://www.mongodb.com/docs/atlas/reference/free-shared-limitations/
- MongoDB Atlas free cluster setup: https://www.mongodb.com/docs/atlas/tutorial/deploy-free-tier-cluster/
- Cloudflare R2 pricing: https://developers.cloudflare.com/r2/pricing/
- WhatsApp/Twilio pricing reference: https://www.twilio.com/en-us/whatsapp/pricing

---

## Final implementation rule

Do not begin full feature development until the existing hosting is tested with a minimal Next.js server application. Hosting compatibility is the biggest unknown in the current plan. Once that passes, build the MVP in phases and keep payment verification and file authorization on the server.

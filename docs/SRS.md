# Software Requirements Specification (SRS)
## Learning & Digital Products Platform

**Project domain:** `learn.waleedafzal.info`  
**Document version:** 1.0  
**Date:** 22 December 2026  
**Status:** Initial baseline for development  
**Brand:** Independent educational brand (separate from 1 Minute Web Dev)  
**Initial audience:** Pakistan and international visitors  
**Initial course format:** Pre-recorded courses  
**Access model:** Customer account required; purchased products appear in the customer's account/library.

---

## 1. Purpose

This document defines the functional and non-functional requirements for a web platform that publishes free educational content and sells digital learning products, including PDF notes, recorded courses, bundles, and downloadable resources.

The first release will use manual payment verification. Customers choose one of three displayed payment methods—Meezan Bank, Easypaisa, or JazzCash—make a transfer outside the website, submit transaction details and proof, and wait for an administrator to verify the funds. Product access is granted only after an authorized administrator approves the payment.

The platform must be designed so that automated payment gateways can be integrated later without redesigning the order, entitlement, and product systems.

## 2. Scope

### 2.1 In scope
- Public marketing and educational website.
- Free articles, tutorials, and resources.
- Product catalogue for notes, recorded courses, bundles, and digital resources.
- Customer registration, login, email verification, and account dashboard.
- Checkout and order creation.
- Manual payment instructions for Meezan Bank, Easypaisa, and JazzCash.
- Payment-proof submission and private storage.
- Admin review, approval, rejection, and audit history.
- Automatic granting of purchased product access after approval.
- Secure in-account access to purchased PDFs and courses.
- Course modules, lessons, video playback, and progress tracking.
- Email notifications.
- Basic analytics, SEO, and reporting.
- Role-based access control and security controls.

### 2.2 Out of scope for initial release
- Automated card processing or direct gateway API integration.
- Guaranteed international card acceptance.
- Live classes, webinars, or instructor scheduling.
- Subscriptions and recurring billing.
- Affiliate marketplace or multiple independent sellers.
- Native iOS/Android apps.
- Automated WhatsApp Business API messaging.
- Certificates, advanced quizzes, and complex examinations (future phase).

## 3. Key assumptions and constraints

1. The domain `learn.waleedafzal.info` is owned/controlled by the project owner.
2. Existing hosting has already been purchased, but its provider, plan, Node.js support, storage limits, and deployment capabilities have not yet been confirmed.
3. The application is planned with Next.js and TypeScript.
4. MongoDB Atlas Free is the initial database option, subject to its current quotas and suitability.
5. The three payment methods are initially manual transfer instructions, not integrated payment gateways.
6. Manual transfer options are primarily suitable for customers who can transfer to the supplied Pakistani bank/wallet accounts. International visitors may not be able to pay conveniently using these methods. International card checkout is a future integration and must not be advertised as available until enabled.
7. Prices and amounts are stored with an explicit currency. Initial manual orders are expected to use PKR.
8. Users must create an account to purchase and access products.
9. Payment screenshots are supporting evidence only. Admins must verify actual funds received in the bank/wallet before approval.
10. The system must not store bank passwords, wallet PINs, OTPs, or card details.

## 4. User roles

### 4.1 Guest
- Browse public pages and published products.
- Read free articles and tutorials.
- View product descriptions, previews, prices, and course curricula.
- Register or log in.

### 4.2 Registered customer
- Manage profile and credentials.
- Create orders and submit payment proof.
- View order/payment status.
- Access purchased notes and courses after approval.
- View course lessons and progress.
- Contact support.

### 4.3 Administrator
- Access protected admin dashboard.
- Create and manage products, courses, notes, categories, coupons, and content.
- View orders and payment submissions.
- Approve/reject payment submissions with a reason or internal note.
- Manage customer access and resolve support cases.
- View sales reports and audit logs.
- Configure payment instructions, notification settings, and site settings.

### 4.4 Super administrator (optional, recommended)
- All administrator permissions.
- Create, deactivate, and assign administrator roles.
- Manage security-sensitive settings.
- Review administrator activity.

## 5. Functional requirements

Priority definitions:
- **P0:** Required for initial launch.
- **P1:** Important, can follow shortly after launch.
- **P2:** Future enhancement.

### 5.1 Public website

| ID | Requirement | Priority |
|---|---|---|
| PUB-01 | The system shall provide a responsive home page. | P0 |
| PUB-02 | The system shall provide public course, notes, resource, and tutorial listings. | P0 |
| PUB-03 | Visitors shall be able to search and filter published products. | P1 |
| PUB-04 | Each product shall have a public detail page with title, description, price, previews, and contents. | P0 |
| PUB-05 | The system shall provide About, Contact, FAQ, Terms, Privacy, and Refund Policy pages. | P0 |
| PUB-06 | Only published products and content shall be visible publicly. | P0 |
| PUB-07 | Public pages shall support SEO metadata, canonical URLs, sitemap, and Open Graph metadata. | P0 |
| PUB-08 | The system shall provide clear free-versus-paid product labels. | P0 |

### 5.2 Authentication and account

| ID | Requirement | Priority |
|---|---|---|
| AUTH-01 | Users shall be able to register using name, email, and password. | P0 |
| AUTH-02 | The system shall securely hash passwords if password-based authentication is used. | P0 |
| AUTH-03 | Users shall be able to log in and log out. | P0 |
| AUTH-04 | The system shall support password reset. | P0 |
| AUTH-05 | The system should support email verification. | P0 |
| AUTH-06 | Users shall be able to view and update permitted profile fields. | P1 |
| AUTH-07 | Admin routes and actions shall require an authorized admin role. | P0 |
| AUTH-08 | Role checks shall be performed server-side, not only in the UI. | P0 |
| AUTH-09 | Admin accounts should use two-factor authentication where supported. | P1 |

### 5.3 Product catalogue and content management

| ID | Requirement | Priority |
|---|---|---|
| CAT-01 | Admins shall create, edit, archive, publish, and unpublish products. | P0 |
| CAT-02 | Product types shall include notes/PDF, recorded course, bundle, and resource. | P0 |
| CAT-03 | Products shall support title, slug, description, category, tags, thumbnail, price, currency, status, and SEO fields. | P0 |
| CAT-04 | Admins shall upload product preview images and sample pages. | P1 |
| CAT-05 | Admins shall configure regular and discounted prices. | P1 |
| CAT-06 | Bundles shall reference multiple existing products. | P1 |
| CAT-07 | Admins shall manage free articles/tutorials separately from paid products. | P0 |

### 5.4 Orders and checkout

| ID | Requirement | Priority |
|---|---|---|
| ORD-01 | A logged-in customer shall be able to create an order from one or more eligible products. | P0 |
| ORD-02 | The server shall calculate and store the order total; client-submitted totals shall not be trusted. | P0 |
| ORD-03 | Every order shall receive a unique, human-readable order number. | P0 |
| ORD-04 | The order shall store a snapshot of product title, quantity, price, currency, discount, and total at purchase time. | P0 |
| ORD-05 | Checkout shall show available manual payment methods. | P0 |
| ORD-06 | The initial payment methods shall be Meezan Bank, Easypaisa, and JazzCash, configurable by admin. | P0 |
| ORD-07 | Payment instructions shall show the account title, account identifier, exact amount, and order reference configured by admin. | P0 |
| ORD-08 | The system shall explain that payment is manual and access is granted after verification. | P0 |
| ORD-09 | The system shall prevent changes to an order's price after payment submission, except through an audited admin adjustment process. | P0 |
| ORD-10 | An order shall not be marked paid merely because a customer visits a success page. | P0 |

### 5.5 Manual payment submission

| ID | Requirement | Priority |
|---|---|---|
| PAY-01 | A customer shall select one payment method for an order. | P0 |
| PAY-02 | A customer shall submit sender name, amount transferred, transaction/reference ID, transfer date/time, and proof file. | P0 |
| PAY-03 | The system shall validate required fields and permitted file types/sizes. | P0 |
| PAY-04 | Payment proof shall be stored privately and shall not be publicly accessible. | P0 |
| PAY-05 | The system shall create a payment submission with pending-review status. | P0 |
| PAY-06 | The system shall flag duplicate transaction IDs for review. | P0 |
| PAY-07 | The customer shall be able to see submission status and admin feedback. | P0 |
| PAY-08 | The customer shall be able to resubmit proof when an admin requests more information, while preserving prior submissions. | P1 |
| PAY-09 | Admins shall be able to view the proof, order details, sender details, and transaction reference. | P0 |
| PAY-10 | Admins shall approve only after verifying the actual funds received in the relevant bank/wallet account. | P0 |
| PAY-11 | Admins shall be able to reject with a reason. | P0 |
| PAY-12 | Approval/rejection shall record admin ID, timestamp, decision, and notes. | P0 |
| PAY-13 | Approval shall be idempotent; repeated clicks shall not create duplicate entitlements or revenue entries. | P0 |
| PAY-14 | The system shall support expired, rejected, under-review, approved, and refunded states. | P1 |

### 5.6 Entitlements and digital library

| ID | Requirement | Priority |
|---|---|---|
| ENT-01 | Only an approved/paid order shall grant access to purchased products. | P0 |
| ENT-02 | The system shall create an entitlement for each purchased product. | P0 |
| ENT-03 | Customers shall see purchased products in their account library. | P0 |
| ENT-04 | Customers shall access purchased notes through their account. | P0 |
| ENT-05 | The system shall check entitlement server-side before delivering a file or protected content. | P0 |
| ENT-06 | Private files shall not be placed in a publicly accessible static folder. | P0 |
| ENT-07 | File access should use short-lived signed URLs or an authenticated streaming/download endpoint. | P0 |
| ENT-08 | Admins shall be able to revoke access with a recorded reason. | P1 |
| ENT-09 | The system may enforce reasonable download limits. | P1 |
| ENT-10 | Optional PDF watermarking may add purchaser/order identifiers. | P2 |

### 5.7 Recorded courses and learning area

| ID | Requirement | Priority |
|---|---|---|
| CRS-01 | Admins shall create courses with description, thumbnail, price, curriculum, and publication status. | P0 |
| CRS-02 | Courses shall contain ordered modules and lessons. | P0 |
| CRS-03 | Lessons shall support video and supplementary text/resources. | P0 |
| CRS-04 | Only enrolled customers shall access paid course lessons. | P0 |
| CRS-05 | Customers shall access courses from their account. | P0 |
| CRS-06 | The system should record lesson completion and course progress. | P1 |
| CRS-07 | The video host shall support private or token-protected playback where possible. | P0 |
| CRS-08 | Admins shall be able to reorder, draft, publish, and update lessons. | P1 |

### 5.8 Notifications

| ID | Requirement | Priority |
|---|---|---|
| NOT-01 | The system shall email customers after order creation. | P0 |
| NOT-02 | The system shall email admins after a payment proof is submitted. | P0 |
| NOT-03 | The system shall email customers after payment approval or rejection. | P0 |
| NOT-04 | The system shall email customers when product access is granted. | P0 |
| NOT-05 | The admin dashboard shall display new payment submissions. | P0 |
| NOT-06 | The system may provide a WhatsApp contact link with a prefilled order message. | P0 |
| NOT-07 | Automated WhatsApp Business API notifications shall be optional and may incur charges. | P2 |
| NOT-08 | Notification delivery attempts and failures should be logged. | P1 |

### 5.9 Admin dashboard and reporting

| ID | Requirement | Priority |
|---|---|---|
| ADM-01 | Admins shall see total orders, approved revenue, pending reviews, and registered users. | P0 |
| ADM-02 | Admins shall filter orders and payments by status, date, method, and customer. | P0 |
| ADM-03 | Admins shall search orders by order number and transaction reference. | P0 |
| ADM-04 | Admins shall manage users and view their orders and entitlements. | P0 |
| ADM-05 | Admins shall manage payment instructions for each method. | P0 |
| ADM-06 | Admins shall view audit logs for sensitive actions. | P0 |
| ADM-07 | Admins should export sales/order reports as CSV. | P1 |
| ADM-08 | Admins shall not be able to see user passwords or authentication secrets. | P0 |

### 5.10 SEO and analytics

| ID | Requirement | Priority |
|---|---|---|
| SEO-01 | Public pages shall have unique page titles and meta descriptions. | P0 |
| SEO-02 | Public pages shall use readable, stable URLs. | P0 |
| SEO-03 | The site shall generate XML sitemap and robots.txt. | P0 |
| SEO-04 | Product/course pages shall use suitable structured data when accurate and applicable. | P1 |
| SEO-05 | Analytics shall distinguish traffic, product views, checkout starts, and completed purchases. | P1 |
| SEO-06 | Admin-only, account, checkout, and payment-proof pages shall not be indexed. | P0 |

## 6. Order and payment state model

### 6.1 Order states
- `awaiting_payment`
- `under_review`
- `paid`
- `rejected`
- `expired`
- `refunded`
- `cancelled`

### 6.2 Payment submission states
- `pending`
- `needs_information`
- `approved`
- `rejected`
- `superseded`

### 6.3 Core workflow
1. Customer creates order.
2. Server calculates price and stores immutable line-item snapshots.
3. Customer selects a payment method and sees configured payment instructions.
4. Customer transfers funds outside the platform.
5. Customer submits proof and transaction details.
6. Server validates input and stores proof privately.
7. Admin receives dashboard/email notification.
8. Admin checks the actual bank/wallet account and transaction.
9. Admin approves or rejects.
10. On approval, a single server-side transaction/service marks the order paid and creates entitlements/enrollments.
11. Customer receives confirmation and sees the product in their account.

## 7. Data requirements

Core collections:
- `users`
- `products`
- `categories`
- `orders`
- `payments`
- `entitlements`
- `courses`
- `modules`
- `lessons`
- `progress`
- `coupons`
- `notifications`
- `auditLogs`
- `siteSettings`

Important data rules:
- Store money as integer minor units (e.g., paisa) or a carefully defined decimal representation; never use floating-point arithmetic for money.
- Store a currency code such as `PKR`, not just a currency symbol.
- Store product price snapshots on order line items.
- Index order number, user ID, payment status, transaction reference, and product slug.
- Enforce uniqueness where appropriate, including order number and normalized transaction reference where business rules allow.
- Never store bank PINs, passwords, OTPs, or card security codes.
- Retain payment proof only as long as operational, legal, and dispute needs require.

## 8. Non-functional requirements

### 8.1 Security
- HTTPS must be enabled.
- Secrets must be stored in server environment variables.
- All privileged operations must be authorized server-side.
- Validate and sanitize all user input.
- Rate-limit login, payment submission, and upload endpoints.
- Validate upload size, extension, MIME type, and file signature where practical.
- Use private object storage for payment proof and paid files.
- Use secure session cookies.
- Apply CSRF protections appropriate to the authentication/action design.
- Log admin approval/rejection, entitlement changes, and settings changes.
- Use least-privilege database and storage credentials.

### 8.2 Performance
- Public pages should use server rendering/static generation where appropriate.
- Images should be optimized.
- Large PDFs and videos should be delivered through file/video storage services, not MongoDB.
- Avoid loading admin-only code on public pages.
- Use pagination for large tables and catalogues.

### 8.3 Availability and recovery
- Configure regular database backups or exports.
- Maintain a documented restore process.
- Monitor application errors and email failures.
- Do not rely on local ephemeral storage for user uploads.

### 8.4 Accessibility and usability
- Responsive design for mobile, tablet, and desktop.
- Keyboard-accessible forms and navigation.
- Clear validation and error messages.
- Payment instructions must be easy to read and copy.
- Payment status must be understandable without technical knowledge.

### 8.5 Maintainability
- Use TypeScript.
- Separate UI, services, data access, validation, and authorization.
- Use reusable components and consistent naming.
- Add automated tests for payment approval and access control.
- Document environment variables and deployment steps.

## 9. Suggested technology stack

| Layer | Technology | Initial cost |
|---|---|---|
| Framework | Next.js | Free/open source |
| Language | TypeScript | Free |
| UI styling | Tailwind CSS | Free |
| Components | shadcn/ui | Free |
| Database | MongoDB Atlas Free | Free within limits |
| ODM | Mongoose | Free/open source |
| Authentication | Auth.js or Better Auth | Free/open source |
| Validation | Zod | Free/open source |
| Forms | React Hook Form | Free/open source |
| File storage | Existing hosting private storage, if supported; otherwise Cloudflare R2 free allowance | Conditional |
| Email | Resend free tier or hosting SMTP | Free within limits |
| WhatsApp | WhatsApp click-to-chat link initially | Free |
| Video | Existing hosting only if suitable; otherwise evaluate a video host | Conditional |
| Analytics | Google Analytics 4 | Free |
| SEO | Google Search Console | Free |
| Source control | Git and GitHub | Free |
| Hosting | Already-purchased hosting, only if Node.js-compatible | Already paid |

Do not assume every hosting plan supports a full Next.js server. Verify Node.js version, persistent process support, memory, environment variables, SSH/build support, storage, backups, and outbound network access before committing to deployment.

## 10. Acceptance criteria for initial release

The release is acceptable when:
1. A visitor can browse published products and free tutorials.
2. A customer can register, verify email if enabled, and log in.
3. A customer can create an order for a published paid product.
4. The server calculates the correct total.
5. Checkout shows the three configured manual payment methods.
6. The customer can submit a valid proof file and transaction details.
7. Payment proof is private and accessible only to authorized admins.
8. Admin receives an email and sees the submission in the dashboard.
9. Admin can verify the transaction and approve/reject it.
10. Approval grants access exactly once.
11. A customer cannot access a paid product before approval.
12. A customer can access approved purchases from their account.
13. Admin actions are recorded in audit logs.
14. Unauthorized users cannot access admin pages, payment proofs, or other customers' purchases.
15. Core pages work on mobile and desktop.
16. Deployment uses HTTPS and production environment secrets.

## 11. Open decisions / deployment gates

The following must be confirmed before production deployment:
- Hosting provider and exact plan.
- Whether hosting supports Node.js applications and the required Node version.
- Whether it supports persistent Next.js server processes and environment variables.
- Whether private file storage is available and can be accessed safely.
- Database region and backup approach.
- Email sender domain and DNS authentication (SPF/DKIM/DMARC).
- Actual account types and terms for receiving regular business payments.
- Final payment review SLA and refund policy.
- Video hosting choice and its privacy controls.
- Legal/tax requirements applicable to the operator and digital sales.

## 12. Official technical references

- Next.js deployment: https://nextjs.org/docs/pages/getting-started/deploying
- cPanel Node.js application requirements: https://docs.cpanel.net/knowledge-base/web-services/how-to-install-a-node.js-application/
- MongoDB Atlas free cluster limits: https://www.mongodb.com/docs/atlas/reference/free-shared-limitations/
- MongoDB Atlas free cluster setup: https://www.mongodb.com/docs/atlas/tutorial/deploy-free-tier-cluster/
- Cloudflare R2 pricing: https://developers.cloudflare.com/r2/pricing/

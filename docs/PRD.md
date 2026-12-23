# Product Requirements Document (PRD)
## Learn — Independent Learning & Digital Products Platform

**Domain:** `learn.waleedafzal.info`  
**Version:** 1.0  
**Date:** 22 December 2026  
**Brand direction:** Independent educational brand  
**Initial product focus:** Programming notes, recorded web-development courses, digital bundles, and free tutorials.

---

## 1. Product vision

Build a trustworthy, easy-to-use learning platform where people can discover practical educational content, purchase high-quality notes and recorded courses, and access everything from a personal account.

The website should combine:
- A content website that earns organic traffic.
- A digital storefront that sells educational products.
- A lightweight learning management system (LMS).
- A manually verified payment workflow suitable for an early-stage seller in Pakistan.

The product should feel like a credible education business, not a temporary file-download page.

## 2. Problem statement

Learners often find scattered tutorials, inconsistent notes, and resources with unclear quality. Independent educators need a way to publish useful free content, sell premium materials, manage orders, and grant access without immediately paying for payment gateway integrations or a complex LMS subscription.

The platform addresses this by bringing discovery, product information, manual payment submission, admin verification, and secure customer access into one website.

## 3. Goals

### Primary goals
1. Launch a branded educational website on `learn.waleedafzal.info`.
2. Publish free, useful content that can attract search traffic.
3. Sell PDF notes, cheat sheets, recorded courses, and bundles.
4. Accept initial manual payments through Meezan Bank, Easypaisa, and JazzCash instructions.
5. Give the administrator a safe, auditable payment approval process.
6. Grant product access automatically after admin approval.
7. Keep recurring software/service costs at zero or near zero during validation, excluding already-purchased domain and hosting.

### Secondary goals
- Build an email audience.
- Understand which topics and products attract buyers.
- Prepare the architecture for automated gateways and international card checkout.
- Add course progress, quizzes, coupons, and certificates after the initial launch.

## 4. Non-goals for the first release

- Acting as a multi-vendor marketplace.
- Automated card payments.
- Claiming international card checkout is available.
- Live teaching or scheduling.
- Subscription billing.
- Mobile applications.
- Advanced community/forum features.
- Automated WhatsApp Business API messages.
- Complex gamification.

## 5. Target users and personas

### Persona A: Programming student
- Wants understandable notes, cheat sheets, and exam preparation resources.
- Often visits from mobile.
- Needs clear product previews, transparent pricing, and easy payment instructions.
- Wants purchased material in one account library.

### Persona B: Beginner web developer
- Wants structured recorded courses and practical examples.
- Needs a clear curriculum and expected outcomes before purchasing.
- Values organized modules and lesson access.

### Persona C: International visitor
- Discovers tutorials and products through search or social media.
- May want to buy from outside Pakistan.
- Initial manual PKR transfer methods may not be convenient or available to them.
- Should see honest payment availability messaging; international card checkout must remain marked unavailable until integrated.

### Persona D: Administrator / owner
- Manages products, lessons, files, prices, and customers.
- Reviews payment submissions and verifies actual deposits.
- Needs quick notifications, a clear pending queue, and an audit trail.
- Wants to avoid duplicate approvals and fraudulent screenshot-only payments.

## 6. Product principles

1. **Trust first:** clear pricing, payment instructions, refund policy, and status updates.
2. **Useful free content:** free articles should solve real problems, not exist only as thin SEO pages.
3. **Account-based access:** paid products appear in the customer's account after approval.
4. **Manual verification is explicit:** the site never pretends a screenshot is an automated payment confirmation.
5. **Secure by default:** paid files and payment proofs are private.
6. **Mobile-first:** checkout and learning experience must work well on phones.
7. **Low operating cost:** prefer free/open-source tools and existing hosting.
8. **Future-ready:** payment and entitlement logic should be modular.

## 7. Product experience and user journeys

### 7.1 Discover and evaluate
1. Visitor arrives from Google, YouTube, Instagram, or a direct link.
2. Visitor reads a tutorial or browses notes/courses.
3. Visitor opens a product detail page.
4. Visitor reviews description, learning outcomes, contents, previews, price, and FAQs.
5. Visitor chooses to purchase.

### 7.2 Purchase and manual payment
1. Customer signs in or creates an account.
2. Customer starts checkout.
3. Server creates an order and calculates its total.
4. Customer selects Meezan Bank, Easypaisa, or JazzCash.
5. Website displays the configured account details, exact amount, and unique order reference.
6. Customer transfers money outside the website.
7. Customer returns and enters sender/transaction details.
8. Customer uploads proof and submits.
9. Website shows “Payment submitted — awaiting verification.”
10. Admin receives an email and sees the item in the admin queue.
11. Admin checks the actual bank/wallet transaction.
12. Admin approves or rejects with a reason.
13. Customer receives an email and sees the updated status.
14. On approval, the purchased product appears in the account.

### 7.3 Access a purchased product
1. Customer logs in.
2. Customer opens My Library or My Courses.
3. System checks entitlement on the server.
4. Customer views the purchased PDF/resource or enters the course.
5. Course progress may be saved for each lesson.

### 7.4 Admin review
1. Admin opens Pending Payments.
2. Admin filters or searches by order number, method, date, or transaction ID.
3. Admin opens the submission and private proof image/PDF.
4. Admin verifies actual funds in the bank/wallet.
5. Admin records an approval or rejection.
6. System updates order and entitlements exactly once.
7. System sends customer notification and records the action.

## 8. Information architecture

### Public navigation
- Home
- Courses
- Notes
- Resources
- Tutorials / Blog
- About
- Contact

### Customer area
- Overview
- My Courses
- My Library
- My Orders
- Payment History
- Profile
- Support

### Admin area
- Overview
- Orders
- Pending Payments
- Products
- Courses
- Notes / Resources
- Categories
- Users
- Coupons
- Tutorials / Blog
- Notifications
- Reports
- Site Settings
- Admin Activity

## 9. Feature requirements by release

### MVP / Release 1
- Responsive public website.
- Product catalogue and detail pages.
- Free tutorial/blog pages.
- Registration, login, logout, password reset.
- Customer account.
- Product types: notes/PDF, recorded course, bundle/resource.
- Admin product and course management.
- Order creation and server-side price calculation.
- Three manual payment instruction options.
- Payment proof upload.
- Private proof storage.
- Admin pending-payment queue.
- Approve/reject with reason.
- Duplicate transaction-reference warning.
- Idempotent entitlement creation.
- Customer library and course access.
- Transactional email notifications.
- Basic admin dashboard.
- Basic SEO and analytics.
- Terms, privacy, and refund pages.

### Release 1.1
- Coupon codes.
- Product reviews.
- Better sales reports and CSV export.
- Course progress tracking.
- Download limits and optional PDF watermarking.
- Resubmission workflow for unclear payment proof.
- More complete notification logs.
- Better search and filtering.

### Release 2
- Automated gateway integration after merchant onboarding.
- International card payments and multi-currency checkout.
- WhatsApp Business API notifications if justified by cost.
- Quizzes and certificates.
- Affiliate/referral program.
- Advanced analytics and marketing automation.
- Additional instructors or teaching contributors.

## 10. Payment and market availability strategy

### Initial manual methods
- Meezan Bank transfer instructions.
- Easypaisa transfer instructions.
- JazzCash transfer instructions.

These are manual transfers. The customer leaves the website or uses their banking/wallet app, transfers the money, then submits evidence.

### Important international limitation
The platform can be visited internationally from day one, but that does not mean it can accept international card payments from day one. Manual transfers to a Pakistani bank or wallet may be difficult, expensive, or unavailable to overseas buyers.

For Release 1:
- Use PKR as the supported manual checkout currency.
- Clearly state that manual payment verification is required.
- Do not display Visa/Mastercard logos as accepted payment methods unless a working card gateway is enabled.
- Do not promise international card checkout.
- Keep the product and order schema currency-aware so international checkout can be added later.

## 11. Pricing and product strategy

Initial product types:
- Single-topic cheat sheets.
- Complete subject notes.
- Interview preparation packs.
- Recorded beginner courses.
- Course + notes bundles.
- Source-code and project-resource packs.

Price points should be tested with real users rather than treated as fixed. Use clear value descriptions and previews to help buyers understand what they receive.

## 12. Content and growth strategy

### Content funnel
Social videos / search → free tutorial → free sample resource → relevant premium product → purchase → customer email list.

### Content categories
- HTML and CSS
- JavaScript
- React and Next.js
- Node.js and APIs
- MERN stack
- Programming fundamentals
- Database concepts
- Interview preparation
- Student/exam resources where relevant

### SEO requirements
- Unique titles and descriptions.
- Search-friendly URLs.
- Useful internal links.
- XML sitemap and robots.txt.
- Canonical URLs.
- Optimized images and good performance.
- Structured data only where accurate.
- Noindex for account, admin, checkout, and payment-submission pages.

### Advertising
Advertising can be added to free educational content only where it does not damage usability. Do not place intrusive ads on checkout, payment instructions, course lessons, or purchased downloads. Ad network approval and revenue are not guaranteed.

## 13. UX and visual direction

Recommended design:
- Clean, modern educational brand.
- Strong typography and readable content widths.
- Clear hierarchy between free content and premium products.
- Product cards with concise descriptions and prices.
- Course detail pages with visible curriculum.
- Checkout with one clear next step at a time.
- Payment method instructions with copyable account/reference details.
- Status labels that explain exactly what is happening.
- Responsive admin dashboard with a high-visibility pending-payment queue.
- Avoid excessive animation and intrusive popups.

## 14. Success metrics

Track these metrics from launch:
- Organic search impressions and clicks.
- Visitors by source.
- Tutorial-to-product click-through rate.
- Product detail page views.
- Checkout starts.
- Payment proof submission rate.
- Payment approval rate.
- Average time from proof submission to admin decision.
- Rejection and resubmission rate.
- Paid conversion rate.
- Revenue by product and payment method.
- Repeat purchase rate.
- Course enrollment and lesson completion (when progress tracking is added).

Do not set arbitrary revenue targets before collecting baseline traffic and conversion data.

## 15. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Hosting does not support Next.js server | Verify Node.js and persistent process support before development; choose a compatible deployment path. |
| Personal wallet/bank account terms do not permit intended business activity | Confirm account terms and merchant/business account requirements with each provider. |
| Fake or reused screenshots | Verify actual funds, flag duplicate transaction references, maintain audit logs. |
| Customer pays wrong amount | Server-calculated order amount, clear instructions, manual reconciliation process. |
| Private PDF URL leaks | Private storage and server-side entitlement checks. |
| Video links are shared | Use private/tokenized video playback where possible. |
| Email goes to spam | Configure sender domain SPF/DKIM/DMARC and monitor delivery. |
| Free-tier limits are exceeded | Monitor quotas, minimize storage, and plan upgrade only when usage justifies it. |
| International buyers cannot pay | Be transparent; add a supported international gateway later. |
| Admin approves twice | Idempotent approval service and unique entitlement constraints. |

## 16. MVP launch checklist

- [ ] Hosting provider and plan confirmed as Node.js-compatible.
- [ ] Domain DNS and HTTPS configured.
- [ ] Database created and access restricted.
- [ ] Admin account secured.
- [ ] Email sender domain configured.
- [ ] Payment account details verified and approved for intended use.
- [ ] Payment and refund policies published.
- [ ] Test product and test customer created.
- [ ] Test order and proof submission completed.
- [ ] Admin approval grants access once.
- [ ] Rejection does not grant access.
- [ ] Direct unauthenticated file access is blocked.
- [ ] Another customer's purchase cannot be accessed.
- [ ] Mobile checkout tested.
- [ ] Backup and restore process tested.
- [ ] Analytics and Search Console configured.

## 17. Product decision baseline

The following decisions are treated as confirmed for this specification:
- Brand: separate independent brand.
- Audience ambition: Pakistan and international visitors.
- Course format: pre-recorded courses.
- Product access: customer account required; products appear in the account after approval.
- Initial payment workflow: manual proof upload and admin verification.
- Payment options: Meezan Bank, Easypaisa, JazzCash.
- Initial additional software budget: $0, excluding existing domain and hosting.

The international audience decision is an audience/availability goal, not a claim that international card payments are already enabled.

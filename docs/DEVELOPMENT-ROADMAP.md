# MonAlo Development Roadmap & Launch Guide

**Purpose:** Clear outline to complete development and publish for general users.  
**Use this as:** Your single checklist and order of operations.

---

## 1. Where You Are Now

| Area | Status | Notes |
|------|--------|------|
| **Landing** | ✅ Done | Hero, footer, Sign in / Get started, Explore MonAlo → home, Learn how it works → page |
| **Auth** | ✅ Done | NextAuth (email + Google), Sign in / Register pages, custom error page |
| **Learning flow** | ✅ Done | Courses list (hardcoded), course detail, lessons, completion, entitlements |
| **Shop** | ⚠️ Partial | Listing is **hardcoded**; product detail uses DB + fallback; **no purchase button on product page** |
| **Blog** | ⚠️ Partial | Listing from DB with fallback; **no post detail page**; **no way to create posts** |
| **Dashboard** | ✅ Done | Entitlements, orders, progress, admin link |
| **Admin** | ✅ Done | Products, courses, lessons CRUD |
| **Payments** | ✅ Done | Stripe Checkout + webhook → order + entitlement |
| **Copy & voice** | ✅ Done | `docs/FRONTEND-COPY-GUIDE.md` |

**Summary:** Core SaaS is built. Remaining work is: **drive all public content from the database**, **finish shop purchase flow**, **add blog post view + authoring**, and **launch readiness** (env, legal, deploy).

---

## 2. Recommended Order to Complete Development

### Phase A — Critical path (must-have before general users)

Do these in order. Without them, the product feels broken or incomplete.

1. **Shop: real products + purchase on product page**
   - **Shop page:** Replace hardcoded list with `prisma.product.findMany()` (optional: only `published` if you add that field).
   - **Product detail page (`/shop/[slug]`):** Replace the static “Purchase with care” button with `<PurchaseButton productId={product.id} />` (or your checkout component) so craft purchases go through Stripe and create orders.
   - **Optional but recommended:** Add `imageUrl` (or similar) to `Product` in Prisma and show it on listing and product page so the shop doesn’t feel placeholder.

2. **Courses: list from database**
   - **Courses page:** Replace hardcoded “course highlights” with data from the DB, e.g. `prisma.course.findMany({ include: { product: true } })`, and only show courses that have a product (and optionally only published products). Ensures what guardians see matches what you create in admin.

3. **Blog: read + write**
   - **Post detail:** Add `/blog/[slug]` page that loads one `BlogPost` by slug and renders title, content, date (and author if you want).
   - **Authoring:** Either an admin UI (e.g. under `/admin`: list posts, create/edit with title, slug, content, published) or API routes for blog CRUD so you can publish posts without touching the DB by hand.

4. **Small fixes**
   - **Dashboard:** The code uses `grantedAt` on entitlements but your schema doesn’t have it. Either add `grantedAt` to the `Entitlement` model or remove that cast and use `createdAt` only.
   - **Navbar:** Add a “Blog” link so the blog is discoverable.
   - **Copy:** Run through key screens and align with `docs/FRONTEND-COPY-GUIDE.md` (loading states, errors, empty states, buttons).

**Rough time:** ~3–5 days if you focus.

---

### Phase B — Trust and polish (should-have before or right after launch)

5. **Legal and policy**
   - **Privacy policy** (`/privacy`): You have the route; ensure content is real (data you collect, how you use it, cookies, kids’ data if under 13).
   - **Terms of use** (`/terms`): Real terms for using the platform and shop.
   - **Optional:** Cookie banner or short notice if you use analytics/cookies (and document in privacy).

6. **Environment and config**
   - **`.env.example`** (or internal doc): List every variable (Neon, NextAuth, Stripe, email, etc.) so you or a teammate can spin up the app and so production has a clear checklist.
   - **Production env:** Set `NEXTAUTH_URL` to your real domain (e.g. `https://monalo.vercel.app`), not localhost. Ensure Stripe webhook URL and secrets are for production.

7. **Guardian clarity**
   - **About page:** Short, honest “why we exist” and “who it’s for” (already in your design notes).
   - **How it works:** You have the page; keep it in sync with how sign-up, courses, and shop actually work.

8. **Error and edge cases**
   - **Auth:** Custom sign-in/register/error pages are done; ensure every error path shows a message from the copy guide (no raw “Error 500” or technical jargon).
   - **Stripe:** Test successful payment and (if possible) one failure path; confirm order and entitlement are created and user sees a clear success or error message.

**Rough time:** ~2–3 days.

---

### Phase C — After launch (nice-to-have)

9. **SEO and sharing**
   - Add or generate `metadata` (title, description) for main routes: `/`, `/courses`, `/shop`, `/blog`, `/how-it-works`, and key dynamic routes (`/blog/[slug]`, `/shop/[slug]`, `/courses/[slug]`).

10. **Monitoring and uptime**
    - Simple uptime check (e.g. cron hitting your landing or health route).
    - Prefer one place for errors (e.g. Vercel logs, or a small error-reporting tool) so you can fix issues quickly.

11. **Guardian vs learner**
    - Dashboard is role-aware (admin vs not). If you later want “guardian” vs “child” accounts (e.g. one parent, multiple learners), that’s a product/schema change for later.

12. **Email**
    - NextAuth email is configured; you can add transactional emails later (e.g. order confirmation, “your child has access to this course”).

---

## 3. Pre-Publish Checklist

Use this right before opening to general users.

### Infrastructure

- [ ] **Hosting:** App deployed (e.g. Vercel) and domain (or default URL) works.
- [ ] **Database:** Production DB (e.g. Neon) in use; migrations applied (`prisma migrate deploy`).
- [ ] **Env in production:**  
  `NEXTAUTH_URL`, `NEXTAUTH_SECRET`, `NEON_DATABASE_URL` (or `PRISMA_ACCELERATE_URL`), Stripe keys and webhook secret, and email/Google if you use them.
- [ ] **Stripe:** Webhook endpoint set to `https://your-domain.com/api/stripe/webhook`; events include `checkout.session.completed`; tested once in production.

### Auth and payments

- [ ] **Sign-in:** At least one provider works (email or Google) in production.
- [ ] **Register/Sign in:** No redirect to `/api/auth/error`; custom sign-in and register pages load.
- [ ] **Checkout:** One real test purchase; order and entitlement created; user can see course/access.

### Content and UX

- [ ] **Courses:** List comes from DB; at least one course has lessons and is purchasable.
- [ ] **Shop:** Products from DB; product page has a working purchase button.
- [ ] **Blog:** At least one post (if you use blog); post detail page works; copy matches brand voice.
- [ ] **Copy:** No “Loading…”, no technical error messages; use `docs/FRONTEND-COPY-GUIDE.md`.

### Legal and trust

- [ ] **Privacy policy:** Published and linked (e.g. footer); content is accurate.
- [ ] **Terms:** Published and linked; acceptable for your use case.
- [ ] **About / How it works:** Present and consistent with actual product.

### Optional but recommended

- [ ] **Health or status:** A simple route (e.g. `/api/health`) that returns 200 for monitoring.
- [ ] **Backups:** Know how (or if) your DB is backed up.

---

## 4. Opinion: How to Finish and Publish

**Scope for “general user” launch**

- Don’t wait for every nice-to-have. Ship when:
  - A guardian can **sign up**, **see real courses**, **buy a course or a product**, and **use the learning flow** (lessons, progress).
  - The **blog** is readable (and you can add posts from admin or API).
  - **Legal** (privacy + terms) and **trust** (about, how it works) are in place.
- That’s Phase A + the legal/config/trust parts of Phase B.

**Order of work**

1. **Shop and courses from DB + purchase on product page**  
   This makes the platform real: real catalog, real checkout. Do this first.

2. **Courses listing from DB**  
   Quick win; one source of truth with admin.

3. **Blog: one post detail page + one way to create posts**  
   So you can publish stories without touching the DB manually.

4. **Dashboard/Navbar/copy and small fixes**  
   Then polish copy and links (Blog in nav, dashboard entitlement date, etc.).

5. **Legal (privacy + terms) and production env**  
   Then do a final pass with the pre-publish checklist and go live.

**Publishing**

- Deploy to **Vercel** (or similar); connect repo; set production env vars; run migrations.
- Point **NEXTAUTH_URL** and Stripe webhook to the live URL.
- After first deploy, do **one full flow**: sign up → view course → purchase (or shop item) → see order and access in dashboard. Fix any breakage before sharing widely.

**Mindset**

- Your README and copy guide already set a clear bar: calm, guardian-friendly, learning-first. Use the roadmap to close gaps, then launch with a small set of real courses and products. You can add features (guardian/learner roles, email, analytics) after you have real users and feedback.

---

## 5. Quick Reference

| Goal | Action |
|------|--------|
| **Shop works end-to-end** | Products from DB on shop page; PurchaseButton on product page; optional imageUrl |
| **Courses match admin** | Courses page uses `prisma.course.findMany` |
| **Blog usable** | `/blog/[slug]` page; admin or API to create/edit posts |
| **Ready for users** | Phase A + legal + production env + pre-publish checklist |
| **Copy** | Always follow `docs/FRONTEND-COPY-GUIDE.md` |

Use this doc as your outline; adjust dates and scope as you go, but keep the order: **critical path first**, then **trust and polish**, then **post-launch improvements**.

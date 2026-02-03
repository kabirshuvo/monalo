# Copilot Prompts: Backend-First Next.js + TypeScript + Prisma (App Router)

Use these prompts in VS Code Copilot (Copilot Chat or the in-editor prompt). For each file below:
1. Create a new file at the path shown.
2. Open Copilot and paste the corresponding prompt (the "Prompt:" text).
3. Ask Copilot to generate the file. Review imports/paths and adjust if necessary.
4. Run `npm install` and `npx prisma generate` after files are added.

General context to paste once (or prepend to every prompt if you prefer):
- Project: Next.js (latest) with TypeScript and App Router.
- Prisma generator output: `./app/generated/prisma`.
- Local DB: Neon Postgres (direct connection string).
- Production runtime: Prisma Accelerate (use `PRISMA_ACCELERATE_URL` in production only).
- Auth: NextAuth.js with Prisma adapter (email magic link + Google optional).
- Payments: Stripe (Checkout + webhook skeleton).
- Use server route handlers under `app/api/*` (App Router).
- Use a Prisma singleton (`lib/prisma.ts`) to avoid re-instantiating client during dev HMR.

---

## 1) File: prisma.config.ts
Prompt:
> Create a TypeScript file `prisma.config.ts` at the project root. The file should:
> - import 'dotenv/config' and { defineConfig, env } from 'prisma/config'
> - export default defineConfig({ schema: 'prisma/schema.prisma', migrations: { path: 'prisma/migrations' }, datasource: { url: env('NEON_DATABASE_URL') } })
> - Include a short comment explaining that NEON_DATABASE_URL is used for CLI/migrations and PRISMA_ACCELERATE_URL is used only in production runtime.

---

## 2) File: prisma/schema.prisma
Prompt:
> Create `prisma/schema.prisma`. Use `generator client` with `provider = "prisma-client-js"` and `output = "../app/generated/prisma"`. Use a `datasource db` with `provider = "postgresql"` (do not include url here because we provide it via prisma.config.ts). Add models for NextAuth compatibility and core app domain:
> - Enums: `UserRole` (USER, ADMIN) and `OrderStatus` (PENDING, PAID, FAILED, REFUNDED).
> - Models: `User` (id, email unique, name, image, role, points, createdAt, relations), `Account`, `Session`, `VerificationToken` (fields required by NextAuth Prisma adapter), `Product`, `Order`, `OrderItem`, `Entitlement`, `UserPoint`, `BlogPost`. Include relations and reasonable field types (String, Int, DateTime, Json where useful), unique constraints, and cascade relation deletes where appropriate.
> - Add short comments in schema for purpose of each model.

---

## 3) File: .env.example
Prompt:
> Create a `.env.example` file illustrating the environment variables:
> - NEON_DATABASE_URL (example Neon direct Postgres: postgresql://USER:PASSWORD@HOST:PORT/DATABASE?sslmode=require)
> - PRISMA_ACCELERATE_URL (commented example prisma+postgres://accelerate.prisma-data.net/?api_key=...)
> - NEXTAUTH_URL, NEXTAUTH_SECRET, EMAIL_SERVER, EMAIL_FROM
> - GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET
> - STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET
> Add comments explaining that NEON_DATABASE_URL is used for migrations locally/CI and PRISMA_ACCELERATE_URL is used in production runtime.

---

## 4) File: tsconfig.json
Prompt:
> Create `tsconfig.json` for Next.js App Router TypeScript project. Include compilerOptions: target ES2022, lib ["DOM","ES2022"], skipLibCheck true, strict true, module ESNext, moduleResolution Node, resolveJsonModule true, isolatedModules true, esModuleInterop true, jsx preserve, baseUrl ".", paths {}. Exclude node_modules. Add a small comment that baseUrl allows absolute imports like "lib/prisma".

---

## 5) File: app/lib/prisma.ts
Prompt:
> Create `app/lib/prisma.ts` that exports a PrismaClient singleton:
> - Import `{ PrismaClient }` from `./generated/prisma/client`.
> - Use a global var to cache client during dev HMR.
> - Determine `isProduction` via `process.env.NODE_ENV === 'production'`.
> - When `isProduction` and `process.env.PRISMA_ACCELERATE_URL` exists, pass `accelerateUrl` to the PrismaClient constructor if the Prisma version supports it (add a `@ts-expect-error` guard if needed); otherwise instantiate normally.
> - Export default prisma client and include comments explaining when NEON vs Accelerate URLs are used.

---

## 6) File: app/api/auth/[...nextauth]/route.ts
Prompt:
> Create NextAuth handler at `app/api/auth/[...nextauth]/route.ts`:
> - Import `NextAuth` from 'next-auth', `EmailProvider` from 'next-auth/providers/email', `GoogleProvider` from 'next-auth/providers/google', `{ PrismaAdapter }` from '@next-auth/prisma-adapter', and `prisma` from 'app/lib/prisma'.
> - Export `authOptions` object configured with `PrismaAdapter(prisma)`, providers: EmailProvider using `process.env.EMAIL_SERVER` and `process.env.EMAIL_FROM`, GoogleProvider using env client id/secret, `secret: process.env.NEXTAUTH_SECRET`, `session: { strategy: 'database' }`.
> - Add `callbacks.session` to attach `user.id` and `user.role` into `session.user`.
> - Create `handler = NextAuth(authOptions)` and export `GET` and `POST` as that handler.
> - Add brief comments.

---

## 7) File: app/lib/auth.ts
Prompt:
> Create `app/lib/auth.ts` with server helpers:
> - Import `getServerSession` from 'next-auth/next' and `authOptions` from 'app/api/auth/[...nextauth]/route'.
> - Export async `getSessionServer()` returning `getServerSession(authOptions)`.
> - Export async `requireAdmin()` that calls `getServerSession(authOptions)` and throws `new Error('Forbidden')` if no session or `session.user.role !== 'ADMIN'`. Return session otherwise.
> - Add comments.

---

## 8) File: app/api/stripe/checkout/route.ts
Prompt:
> Create a Checkout API route at `app/api/stripe/checkout/route.ts`:
> - Import `NextResponse` from 'next/server', `Stripe` from 'stripe', `prisma` from 'app/lib/prisma', `getServerSession` from 'next-auth/next', and `authOptions` from 'app/api/auth/[...nextauth]/route'.
> - Initialize `stripe` with `process.env.STRIPE_SECRET_KEY` and `apiVersion: '2022-11-15'`.
> - Export async `POST(req)` that:
>   - gets session via `getServerSession(authOptions)` and returns 401 if absent.
>   - parses JSON body to get `productId`, `successUrl`, `cancelUrl`.
>   - fetches product from `prisma.product.findUnique`.
>   - creates a Stripe Checkout Session with `payment_method_types: ['card']`, `mode: 'payment'`, `line_items` using product price data, `customer_email` from session user, `client_reference_id` set to session user id, `metadata.productId`, and success/cancel URLs.
>   - returns JSON `{ url: checkoutSession.url }`.
> - Add error handling and comments.

---

## 9) File: app/api/stripe/webhook/route.ts
Prompt:
> Create Stripe webhook handler at `app/api/stripe/webhook/route.ts`:
> - Import `NextResponse` from 'next/server', `Stripe` from 'stripe', and `prisma` from 'app/lib/prisma'.
> - Set `export const runtime = 'nodejs'`.
> - Initialize stripe with `process.env.STRIPE_SECRET_KEY`.
> - Export async `POST(req)` that:
>   - reads raw body via `req.arrayBuffer()` and gets `stripe-signature` header.
>   - constructs `event` with `stripe.webhooks.constructEvent(raw, sig, process.env.STRIPE_WEBHOOK_SECRET)`.
>   - when `event.type === 'checkout.session.completed'`:
>     - retrieve full session with `expand: ['line_items']`.
>     - get `client_reference_id` as `userId`, `metadata.productId`.
>     - fetch product from DB, compute `totalCents`.
>     - run `prisma.$transaction` to:
>       - create `order` (userId, totalCents, currency, stripeId, status 'PAID'),
>       - create `orderItem`(s),
>       - create `entitlement` for the user/product,
>       - create `userPoint` row (points, reason 'purchase', metadata),
>       - increment user's `points` via `tx.user.update`.
>   - return success response. Add error handling and logs.

---

## 10) File: prisma/seed.ts
Prompt:
> Create `prisma/seed.ts` script:
> - Import `prisma` from '../app/lib/prisma'.
> - `main()` should:
>   - create admin user `admin@example.com` with role 'ADMIN' if not exists.
>   - create example products if none exist: "Intro to TypeScript" (1999 cents) and "Next.js App Router Bootcamp" (2999 cents).
>   - print logs and exit gracefully.
> - Run `prisma.$disconnect()` in finally.
> - Add comments about running with `ts-node` or `npm run seed`.

---

## 11) package.json scripts snippet
Prompt:
> Provide a JSON snippet suitable for merging into `package.json` scripts:
> ```
> "scripts": {
>   "dev": "next dev",
>   "build": "next build",
>   "start": "next start",
>   "postinstall": "prisma generate",
>   "prisma:migrate": "prisma migrate dev --name init",
>   "prisma:deploy": "prisma migrate deploy",
>   "prisma:generate": "prisma generate",
>   "seed": "ts-node prisma/seed.ts"
> }
> ```
> - Explain that `postinstall` runs `prisma generate` so the client is available after `npm ci` on CI and local `npm install`.

---

## 12) Optional: README snippet
Prompt:
> Generate a concise `README.md` section describing backend-first setup:
> - Install: `npm install`
> - Local env: copy `.env.example` -> `.env.local` and set `NEON_DATABASE_URL`.
> - Generate Prisma client: `npx prisma generate`
> - Run migrations (dev): `npx prisma migrate dev --name init`
> - Seed: `npm run seed`
> - Dev: `npm run dev`
> - Note: In production use `PRISMA_ACCELERATE_URL` for runtime and run migrations in CI using `NEON_DATABASE_URL` with `npx prisma migrate deploy`.

---

## Suggested follow-ups (use these prompts to iterate)
- "Refactor `app/lib/prisma.ts` to fallback to `process.env.DATABASE_URL` if `NEON_DATABASE_URL` is not set; keep accelerate usage only if `PRISMA_ACCELERATE_URL` is present."
- "Create `app/api/admin/products/route.ts` as an admin-only POST endpoint to create products, using `requireAdmin()` from `app/lib/auth.ts`. Validate input with zod."
- "Create minimal frontend `app/page.tsx` landing page and `app/shop/[slug]/page.tsx` product page that fetches product server-side and shows a Buy button."
- "Generate `.github/workflows/prisma-migrate.yml` workflow to run `prisma migrate deploy` using `secrets.NEON_DATABASE_URL` on push to `main`."

---

## Usage tips
- If Copilot's generated import paths differ, update them to match the generator output path (`./app/generated/prisma/client`) and your file layout.
- When generating `lib/prisma.ts`, if TypeScript complains about `accelerateUrl`, remove that option and use the Prisma extension API per your Prisma docs or set `DATABASE_URL` in Vercel to the accelerate string (if comfortable).
- After adding Prisma files run `npx prisma generate` and then `npx prisma migrate dev --name init` (with `NEON_DATABASE_URL` set).
- Use the Stripe CLI to test webhooks locally: `stripe listen --forward-to localhost:3000/api/stripe/webhook`.

---

If you'd like, I can now:
- produce a single combined Copilot Chat prompt that instructs Copilot to create the entire scaffold in sequence, or
- generate the GitHub Actions YAML for migrations and a Vercel env checklist. Which next?
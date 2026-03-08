# MonAlo Architecture Overview

## Core Stack

-   Next.js (App Router)
-   React 19
-   TypeScript
-   Prisma ORM
-   Neon PostgreSQL
-   NextAuth Authentication
-   Stripe Payments
-   Tailwind CSS
-   shadcn/ui

## High Level Architecture

Client (Browser) ↓ Next.js App Router ↓ API Routes ↓ Prisma ORM ↓ Neon
PostgreSQL

External services: - Stripe (payments) - Google Auth - Email provider

## Application Layers

### 1. UI Layer

Built with shadcn/ui components and Tailwind CSS.

### 2. Routing Layer

Next.js App Router handles pages, layouts, and API endpoints.

### 3. Business Logic Layer

Handles: - payments - entitlements - course access - user roles

### 4. Data Layer

Prisma models stored in PostgreSQL.

## Key Systems

Learning System Course → Lesson → Progress

Commerce System Product → Order → Payment → Entitlement

Content System Blog → Articles → Stories

## Security

-   NextAuth session protection
-   Server-side entitlement checks
-   Stripe webhook verification

## Scaling Strategy

Future scalability improvements: - CDN for media - background jobs for
emails - caching with edge middleware

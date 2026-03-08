# MonAlo Launch Checklist

## Infrastructure

-   deploy application
-   configure production database
-   run prisma migrations
-   configure environment variables

Required variables:

NEXTAUTH_URL NEXTAUTH_SECRET DATABASE_URL STRIPE_SECRET_KEY
STRIPE_WEBHOOK_SECRET

## Payments

-   configure Stripe webhook
-   test checkout
-   confirm order creation
-   confirm entitlement creation

## Authentication

-   test login
-   test registration
-   confirm session persistence

## Content

-   at least one course
-   multiple lessons
-   at least one blog post
-   shop products visible

## Legal

-   privacy policy page
-   terms of use page
-   about page

## Final Test

Full user flow:

Visitor → Sign Up → Buy Course → Access Lessons → View Dashboard

Fix any issues before public release.

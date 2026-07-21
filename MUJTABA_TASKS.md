# Backend Development Brief: Phase 2 (Assignee: Mujtaba)

This document outlines the next phase of backend development for the Nexus Advisory project. The goal is to upgrade the site from a static frontend with basic email functionality into a secure, production-ready enterprise application.

## Primary Objective 1: Database Lead Tracking (CRM Integration)

Currently, the `/api/contact` route only sends an email via `nodemailer`. If the SMTP server fails, the lead is lost. We need a persistent database layer.

### Tasks:
1. **Set up an ORM & Database:**
   - Initialize **Prisma** (`npm install prisma --save-dev`, `npx prisma init`).
   - Connect it to a free **Vercel Postgres** database (or Supabase/Neon).
2. **Define the Schema:**
   - Create a `Lead` model in `schema.prisma` with fields: `id`, `firstName`, `lastName`, `email`, `company`, `message`, `status` (default: 'NEW'), and `createdAt`.
3. **Update `/api/contact`:**
   - Modify the API route so that upon successful Zod validation, the data is **first** saved to the database via Prisma.
   - **Then**, trigger the email notification via `lib/mail.ts`.
   - Wrap both in a `try/catch` block to handle database or SMTP failures gracefully.

## Primary Objective 2: API Security & Rate Limiting

The contact form is currently vulnerable to spam bots submitting thousands of requests and draining the email quota.

### Tasks:
1. **Implement Rate Limiting:**
   - Use **Upstash Redis** (free tier) and the `@upstash/ratelimit` package.
   - Add a rate limit to the `/api/contact` route restricting users to a maximum of **3 requests per IP per hour**.
2. **Bot Protection (Optional but Recommended):**
   - Integrate **Cloudflare Turnstile** or **Google reCAPTCHA v3** into the frontend form.
   - Update the API route to verify the captcha token with Cloudflare/Google before processing the email/database logic.

## Stretch Goal 1: Headless CMS Integration

The client will eventually want to update their testimonials and services without touching the code.

### Tasks:
1. **Setup Sanity.io or Contentful:**
   - Create a free tier account and define a schema for `Testimonial` (Quote, Name, Title, Company).
2. **Fetch Data Server-Side:**
   - Create a utility function (e.g. `lib/cms.ts`) to fetch these testimonials.
   - Update `app/testimonials/page.tsx` to pull data from the CMS instead of the hardcoded array.

## Stretch Goal 2: Live LinkedIn Feed

The current `components/social/LinkedInFeed.tsx` uses mock data.

### Tasks:
1. **LinkedIn API Setup:**
   - Register an application on the LinkedIn Developer Portal.
   - Authenticate and get an access token for the client's company page.
2. **Dynamic Fetching:**
   - Create an `/api/social/linkedin` route that fetches the latest 3 posts from the company page.
   - Update the frontend component to consume this API route.

---

**Build Constraints Reminder:** When adding these new packages (Prisma, Upstash, etc.), ensure they are compatible with Next.js 15 App Router. The site is currently deployed on Vercel as serverless functions. Ensure any database connection strings are added to the `.env` file and **not** committed to GitHub.

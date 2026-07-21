# Nexus Corporate Website - Master Phase Plan

This document tracks the end-to-end phases for building the Nexus website across all team members (Lead, Hasnain, and Mujtaba). 

---

## Phase 1: Architecture, Scaffolding, & DevOps (Lead - 50%)
**Status: COMPLETED**

- [x] **Project Reset**: Cleaned up the old intake system repository and re-initialized for the Nexus website.
- [x] **Routing Architecture**: Scaffolded the 5 required pages (`/`, `/about`, `/services`, `/testimonials`, `/contact`).
- [x] **Layout Architecture**: Scaffolded placeholders for the global `Navbar` and `Footer`.
- [x] **API Architecture**: Scaffolded the placeholder `/api/contact` route.
- [x] **DevOps**: Committed the fresh codebase and pushed to GitHub for Vercel deployment.

---

## Phase 2: UI Engineering & Design System (Hasnain - 25%)
**Status: PENDING**
*(See `hasnain-ui-tasks.md` for detailed agent instructions)*

- [ ] **Design System Setup**: Initialize `shadcn/ui` base components.
- [ ] **Navy Corporate Theme**: Configure TailwindCSS with the requested Navy palette (No Red allowed).
- [ ] **Global Layouts**: Build the Navbar (with "Let's Talk" button) and Footer.
- [ ] **Page Construction**: Build the clean, box-design UI for Home, About, Services, and Testimonials.
- [ ] **Contact Page UI**: Build the visual "Let's Talk" contact form.
- [ ] **Responsiveness**: Ensure the entire site is mobile-friendly with minimal scrolling.

---

## Phase 3: Backend & Integrations (Mujtaba - 25%)
**Status: PENDING**
*(See `mujtaba-backend-tasks.md` for detailed agent instructions)*

- [ ] **Contact Form Validation**: Write `zod` schemas for the "Let's Talk" form.
- [ ] **Contact Form API**: Implement `/api/contact` to receive and validate form submissions.
- [ ] **Email Notifications**: Setup an email service so Nexus receives the contact submissions.
- [ ] **Booking Integration**: Embed or integrate a scheduling tool (like Calendly) for discovery meetings.
- [ ] **Social Media Integration**: Add social media links/feeds (e.g., LinkedIn).

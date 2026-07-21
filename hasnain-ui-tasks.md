# Hasnain's UI Engineering Plan
**Role**: UI/UX Engineer & Frontend Developer (25%)
**Objective**: Build out the user interface and design system for the **Nexus Corporate Website**.

> **Instruction for Antigravity (Hasnain's Agent)**: 
> You are acting as Hasnain's expert UI Assistant. The Lead Engineer has set up the core routing and layout placeholders for the Nexus website. Your job is to strictly follow this phased approach to implement the presentation layer according to the client's PDF requirements.

## Client Requirements (Nexus)
- **Business**: Commercial banking advisory firm focused on cash flow lending and treasury management services.
- **Target Audience**: CEOs, CFOs, Finance Directors of mid-size companies ($10M+ lending needs).
- **Design Preferences**: Modern, Minimalist, Corporate, Professional.
- **Color Palette**: Navy (Primary/Brand). **Do NOT use Red**.
- **Inspirations**: `boostcfo.com` (Clean, simple, "let's talk" feature). `blacklinestrategies.com` (Clean box design).

---

### Phase 1: Design System Setup
1. **Initialize shadcn/ui**: Install the necessary base components into `components/ui/` (e.g., button, card, input, textarea, form).
2. **Global Theme**: Update Tailwind configuration to enforce the Navy blue color palette and a professional, corporate typography (e.g., Inter or Roboto). Ensure absolutely no red is used in the primary theme.

### Phase 2: Core Layouts
1. **Navbar & Footer**: Flesh out `components/layout/Navbar.tsx` and `components/layout/Footer.tsx`. The Navbar must have links to Home, About Us, Services, Testimonials, and a prominent "Let's Talk" (Contact) button.
2. **Clean Box Design**: Create reusable container components that reflect the "clean box design" the client requested (sharp, professional cards with subtle shadows).

### Phase 3: Page Implementation
1. **Home Page (`app/page.tsx`)**: Build the landing page. It must establish credibility immediately.
2. **About Us (`app/about/page.tsx`)**: Corporate background.
3. **Services (`app/services/page.tsx`)**: Treasury management and cash flow lending advisory services.
4. **Testimonials (`app/testimonials/page.tsx`)**: Client success stories.
5. **Contact (`app/contact/page.tsx`)**: The "Let's Talk" page containing the contact form UI.

### Phase 4: Responsiveness & Polish
- Ensure mobile-friendliness with minimal scrolling.
- The UI must feel premium and trustworthy for high-net-worth corporate clients.

# Project memory

## Product intent & audience

- **Meridian Express** — premium international courier & logistics company website, FedEx/DHL-class depth but an original brand.
- Production-ready marketing site plus customer accounts, shipment booking, live tracking, customer dashboard, and admin operations dashboard; audience: individual shippers, business, enterprise logistics buyers.

## Brand personality & voice

- Premium, global, trustworthy, professional; original identity — not a clone of existing carriers.

## Visual design & UX direction

- Palette: deep navy + white + warm orange accent; fonts Inter / Plus Jakarta Sans.
- Motion: smooth animations/micro-interactions (animated navy/grid backdrops, floating badges, live timelines).
- Layout: sticky header with utility bar; responsive mega-menu; full mobile drawer.
- Sections: Hero with Track/Ship/Quote tool card + live stats; tiered Services (Sprint, Express, Priority, Economy, Freight, Returns); tracking showcase; rates table; transit time calculator; Global Reach; Why Choose Us; Business Solutions CTA; Locations cards; Testimonials; Newsroom; FAQ accordion; Contact form; **Ship Now** booking form; **Your Account** customer dashboard; **Operations dashboard** (admin).
- **Route map:** dark world-style map above the journey timeline in the tracker — animated route line, moving plane marker, pulsing end markers; states include mid-route, "Delivered", "Awaiting pickup".
- **Sign-in modal:** header "Sign In" opens email/password modal with sign-up toggle; signed-in state shows "Sign out".
- **Ship Now form:** four-step flow (service → pickup → delivery → package info); success shows unique auto-generated tracking number (`MRX 1234 5678 9012`) with copy button; guests prompted to sign in first. All "Ship Now" buttons scroll to it. Printable shipping labels included.
- **Customer dashboard:** signed-in users see full shipment history with live status badges; empty/error states handled.
- **Admin dashboard:** totals (shipments, in-transit, customers); every shipment with sender, recipient, route; expandable to update status — updates append scan events to the customer's timeline; lists signed-up customers with join date and role.
- **Legal pages:** five documents (Terms of Use, Privacy Policy, Cookie Notice, Accessibility statement, Site Map) open from footer links in a clean slide-over panel with tabs; courier-specific content, real email/phone included.
- Section-level components under `src/`, wired through `App.tsx`.

## Decisions, constraints & rationale

- Stack: Vite + React + JSX, Tailwind CSS, lucide-react icons; no extra UI/icon packages; `@/` path alias imports.
- Build must pass cleanly (tsc + Vite, zero errors); CSS `@import` for fonts before `@tailwind`; avoid unused imports/exports.
- **Contact details (live):** email meridianexpressglobals@gmail.com (Contact + footer, `mailto:`); phone +1 262 374-5619 (utility bar, Contact, footer, `tel:`).
- **Formspree:** contact form posts to `https://formspree.io/f/mkjrdpgg` with sending/success/error states; named fields (name, email, company, message).
- **Backend (Supabase):** used for auth and shipments. Real email/password auth; shipments saved with row-level security locked to owning account (verified).
- **Tracker ↔ DB connected:** lookups check real customer shipments first, then fall back to three demo journeys (`MRX 4827 9913 5567` in transit, `MRX 1193 0045 7821` delivered, `MRX 7745 0021 3390` label created). Demo numbers come from pre-loaded data, not the DB. Tracker UX: normalized input, loading spinner, full result (status badge, route, ETA, map, timeline), red "not found" error, Enter key, disabled states.
- **Admin claim:** the first account to sign up after publishing becomes the admin automatically (one-time secure claim); advised user to sign up first.
- **Nav audit:** all menu items, "Ship Now" buttons, and footer links verified/fixed to scroll to real sections (including legal links).
- **Work interruption resolved:** a prior session was cut off by credit limits; on resume, confirmed all pending work (legal pages) was actually completed before the cutoff — only the summary message was lost. Site is complete and build-clean.
- Site is build-clean and publish-ready; user confirmed intent to publish.

## Open questions & assumptions

- **URL/domain:** user asked where to edit the URL — explained it's set at publish time (site name) and custom domains (e.g. meridianexpress.com) require purchase + connection; offered walkthrough, no decision yet.
- Custom-domain email (e.g. hello@meridianexpress.com) suggested over Gmail; no decision yet.
- **User may provide images** for the site; awaiting upload.
- No routing (single-page scroll nav) or CMS; deployment platform unspecified.
- **Remaining top-tier enhancements** (offered, not requested yet): real photography, automatic email notifications on status changes, price quote/payment step in booking.
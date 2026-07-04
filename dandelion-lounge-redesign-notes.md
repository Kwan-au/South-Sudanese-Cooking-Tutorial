# Dandelion Lounge & Eatery — Redesign: Component Breakdown & Conversion Notes

File: `dandelion-lounge-redesign.html` — a single self-contained HTML file (Tailwind CSS via CDN + vanilla JS, no build step). Open it directly in a browser.

## Component breakdown

| Component | Details |
|---|---|
| **Header / Nav** | Sticky, blurred background, logo, desktop nav, dark-mode toggle, cart icon with live badge, mobile hamburger menu with slide-down panel. |
| **Hero** | Gradient background (forest → clay), headline, sub-copy, trust stats (rating, years open, menu size), dual CTAs ("Order Online", "Reserve a Table"), floating coffee callout card, food-photo placeholder. |
| **Info strip** | Hours / address / phone at a glance, secondary reservation nudge. |
| **Menu & Ordering** | 4 tabbed categories (Breakfast, Lunch & Bowls, Coffee & Drinks, Desserts), 12 item cards. Items marked "Customisable" open a modal (size, milk/base, extras, notes, qty) that computes a live price before adding to cart; simple items add directly. Cart is a slide-over drawer with qty steppers, remove, subtotal, and a floating mobile "FAB" summarising item count + total. |
| **Loyalty banner + modal** | Inline promo banner mid-page plus a dedicated modal (name/email/phone/consent) reachable from the header, banner, and footer. Auto-opens once per visitor after 15s (localStorage-gated) as a soft engagement prompt. |
| **About** | Brand story + 3 value badges (locally sourced, made fresh daily, family/pet friendly) + image. |
| **Gallery** | 9-image CSS-columns masonry grid; each tile opens a lightbox with caption. |
| **Testimonials** | 4-slide carousel with prev/next, dot indicators, autoplay (pauses on hover), star ratings, avatar. |
| **Reservations** | Real-time-style calendar: month navigation, disabled past dates, deterministic pseudo-random slot availability per day, guest stepper, contact form with inline validation, success confirmation panel with a "book another" reset. (Calendar/availability logic is a placeholder — swap `renderTimeSlots` for a real API call.) |
| **Location** | Address/hours/phone/email list, "Get Directions" link (opens Google Maps search), static map placeholder image. |
| **Footer** | Sitemap links, contact block, newsletter signup, social icons. |
| **Cross-cutting** | Dark mode (`class` strategy, persisted + respects `prefers-color-scheme`), scroll-reveal animations via `IntersectionObserver`, toast notifications, Escape-to-close + focus-trapping on all modals/drawers, skip-to-content link, ARIA labels/roles throughout (dialogs, tabs, carousel, live regions). |

## What's wired vs. placeholder

- **Wired (functional JS, client-side only):** tabs, cart math, customisation pricing, dark mode, calendar navigation/selection, form validation, modal open/close/focus handling, carousel, gallery lightbox.
- **Placeholder (needs backend integration):** checkout button, reservation submission, loyalty signup, newsletter signup, map embed, availability data — currently either `alert`/toast stand-ins or client-only state with no persistence.

## Suggested improvements for conversion

1. **Replace placeholder imagery with real photography** — food/interior photos consistently lift cafe conversion more than any UI change; prioritize the hero and menu cards first.
2. **Add urgency/scarcity to reservations** — e.g. "Only 2 tables left tonight" pulled from real availability, not just open slots.
3. **Persist the cart** (localStorage) so users don't lose selections if they navigate away or the tab reloads.
4. **Make loyalty value concrete before the ask** — show points-per-dollar or a reward ladder in the modal, not just "sign up free."
5. **Add exit-intent or scroll-depth triggers** for the loyalty modal in addition to the timer, and cap the timer trigger to first-time visitors only (already localStorage-gated — extend to also skip it on the reservation/checkout flow so it doesn't interrupt conversion-critical moments).
6. **Surface social proof near CTAs** — a star-rating snippet next to "Order Online" / "Reserve" buttons, not only in the testimonials section.
7. **Shorten the reservation form** — phone OR email (not both required) reduces drop-off; ask for the second only after confirming.
8. **Add order minimums/delivery radius messaging** near the cart checkout button before users invest time customising items.
9. **SEO/structured data** — add `Restaurant`/`Menu` JSON-LD and proper `<meta>` (Open Graph) tags once real content/images are in place, since this file currently only has a basic description tag.
10. **Real-time reservation backend** — replace the deterministic pseudo-random slot generator with an actual availability API (e.g. via a webhook/POS integration) so the "real-time" promise is genuine, not simulated.
